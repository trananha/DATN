import datetime
from datetime import time
from datetime import timedelta
from django.utils import timezone
from ortools.sat.python import cp_model
from django.forms import ValidationError

from movie.models import Movie
from branch.models import Branch
from room.models import Room
from showtime.models import Showtime
from seat.models import Chair, Seat
from showtime.serializers import ShowtimeSerializer
from utils.messages import *


def transfer_time(time_code):
    if time_code == 1:
        return time(hour=9, minute=30, second=0)
    elif time_code == 2:
        return time(hour=12, minute=0, second=0)
    elif time_code == 3:
        return time(hour=14, minute=30, second=0)
    elif time_code == 4:
        return time(hour=17, minute=0, second=0)
    elif time_code == 5:
        return time(hour=19, minute=30, second=0)
    elif time_code == 6:
        return time(hour=22, minute=0, second=0)
    else:
        raise ValidationError(TIME_CODE_NOT_EXIST)

class ShowtimeCreator(cp_model.CpSolverSolutionCallback):
    """Create Showtime object from solutions"""

    def __init__(self, showtimes, all_movies, num_days,
                 num_rooms, num_showtimes, limit,
                 start_date, end_date):
        cp_model.CpSolverSolutionCallback.__init__(self)
        self._showtimes = showtimes
        self._num_movies = len(all_movies)
        self._all_movies = all_movies
        self._num_days = num_days
        self._num_rooms = num_rooms
        self._num_showtimes = num_showtimes
        self._solution_count = 0
        self._solution_limit = limit
        self.start_date = start_date
        self.end_date = end_date
        self.data = []

    def on_solution_callback(self):
        self._solution_count += 1

        showtimes = []
        seats = []

        for d in range(self._num_days):
            start_date = self.start_date
            date = start_date + timedelta(days=d)

            for r in self._num_rooms:
                room = Room.objects.get(id=r)

                if Showtime.objects.filter(
                    date=date,
                    room=room,
                ).exists():
                    continue

                for s in range(self._num_showtimes):
                    for m in self._all_movies:
                        if self.Value(self._showtimes[(m[0], d, r, s)]):
                            movie = Movie.get_by_name(name=m[0])

                            showtime = Showtime(
                                movie=movie,
                                date=date,
                                show_time=transfer_time(time_code=s+1),
                                room=room,
                            )

                            chairs = Chair.objects.filter(
                                room=room,
                            )

                            for chair in chairs:
                                seat = Seat(
                                    chair=chair,
                                    showtime=showtime,
                                )

                                seats.append(seat)

                            showtimes.append(showtime)

        self.data = Showtime.objects.bulk_create(
            objs=showtimes,
        )

        Seat.objects.bulk_create(
            objs=seats,
        )

        if self._solution_count >= self._solution_limit:
            self.StopSearch()

    def schedule_data(self):
        return self.data

    def solution_count(self):
        return self._solution_count


def scheduling(days, movies_id, start_date, end_date, branch_id, showtimes=6):
    movies = []

    for id in movies_id:
        movie = list(Movie.objects.filter(
            id=id,
        ).values_list(
            'name',
            'num_save',
        ))

        movies.append(movie[0])

    num_showtimes = showtimes
    all_showtimes = range(num_showtimes)

    num_days = days
    all_days = range(num_days)

    branches = Branch.objects.filter(id__in=branch_id)

    for branch in branches:
        model = cp_model.CpModel()

        showtimes = {}

        all_rooms = list(Room.objects.filter(
            branch=branch,
        ).values_list(
            'id',
            flat=True,
        ))

        num_rooms = len(all_rooms)

        for movie in movies:
            for day in all_days:
                for room in all_rooms:
                    for showtime in all_showtimes:
                        showtimes[(movie[0], day, room, showtime)] = model.NewBoolVar(
                            'showtime_movie%sday%iroom%ishowtime%i' % (movie, day, room, showtime)
                        )

        # 1) Each showtime is assigned to exactly one movie in the schedule period.
        for day in all_days:
            for room in all_rooms:
                for showtime in all_showtimes:
                    model.AddExactlyOne(showtimes[(movie[0], day, room, showtime)] for movie in movies)
                    

        # 2) Each movie is shown at least one showtime per day.
        for movie in movies:
            for day in all_days:
                model.AddAtLeastOne(showtimes[(movie[0], day, room, showtime)] 
                            for showtime in all_showtimes for room in all_rooms)
        
        sum_showtimes = num_showtimes * num_days * num_rooms


        # Calculate sum of marked numbers of all movies
        sum_marked = 0
        for movie in movies:
            if movie[1] == 0:
                list_movie = list(movie)
                list_movie[1] = num_days
                movie = tuple(list_movie)
            sum_marked += movie[1]
        
        if (sum_marked <= 0): sum_marked = 1


        # 3) Min of showtimes of a movie is depend on number of mark
        for movie in movies:
            num_showtime_shown = []

            for day in all_days:
                for room in all_rooms:
                    for showtime in all_showtimes:
                        num_showtime_shown.append(showtimes[(movie[0], day, room, showtime)])

            min_showtimes_per_movie = movie[1] * sum_showtimes // sum_marked
            print('{} {}'.format(movie[0], min_showtimes_per_movie))
            model.Add(min_showtimes_per_movie <= sum(num_showtime_shown))
            
        
        # 4) Divide number of showtimes evenly into days
        for movie in movies:
            for day in all_days:
                num_showtime_in_a_day = []
                for room in all_rooms:
                    for showtime in all_showtimes:
                        num_showtime_in_a_day.append(showtimes[(movie[0], day, room, showtime)])
            
                min_showtimes_per_movie = movie[1] * sum_showtimes // sum_marked
                min_showtime_in_a_day = min_showtimes_per_movie // len(all_days)
                model.Add(min_showtime_in_a_day <= sum(num_showtime_in_a_day))
                
        # 5 ) Most popular movie is shown at golden hour (19:30)
        most_saved_movie = movies[0]
        for movie in movies:
            if (most_saved_movie[1] < movie): most_saved_movie = movie
            
        for day in all_days:
            model.AddElement(showtimes[(most_saved_movie[0], day, room, 4)] for room in all_rooms) # 4 is timecode of 19:30

                

        # Creates the solver and solve.
        solver = cp_model.CpSolver()
        solver.parameters.linearization_level = 0

        # Enumerate all solutions.
        solver.parameters.enumerate_all_solutions = True

        # Display the first solutions.
        solution_limit = 1
        solution_printer = ShowtimeCreator(
            showtimes=showtimes,
            all_movies=movies,
            num_days=num_days,
            num_rooms=all_rooms,
            num_showtimes=num_showtimes,
            limit=solution_limit,
            start_date=start_date,
            end_date=end_date,
        )

        solver.Solve(model, solution_printer)

    showtimes = solution_printer.schedule_data()

    data = ShowtimeSerializer(
        instance=showtimes,
        many=True,
    ).data

    return data

        # Statistics.
        # print('\nStatistics')
        # print('  - conflicts      : %i' % solver.NumConflicts())
        # print('  - branches       : %i' % solver.NumBranches())
        # print('  - wall time      : %f s' % solver.WallTime())
        # print('  - solutions found: %i' % solution_printer.solution_count())
