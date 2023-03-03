import datetime
from ortools.sat.python import cp_model

from movie.models import Movie
from branch.models import Branch
from room.models import Room


class MoviesPartialSolutionPrinter(cp_model.CpSolverSolutionCallback):
    """Print intermediate solutions."""

    def __init__(self, showtimes, all_movies, num_days, num_rooms, num_showtimes, limit):
        cp_model.CpSolverSolutionCallback.__init__(self)
        self._showtimes = showtimes
        self._num_movies = len(all_movies)
        self._all_movies = all_movies
        self._num_days = num_days
        self._num_rooms = num_rooms
        self._num_showtimes = num_showtimes
        self._solution_count = 0
        self._solution_limit = limit

    def on_solution_callback(self):
        self._solution_count += 1
        print('Solution %i' % self._solution_count)
        for d in range(self._num_days):
            print('Day %i' % d)
            for r in self._num_rooms:
                print('At room %i' % r)
                for s in range(self._num_showtimes):
                    for m in self._all_movies:
                        if self.Value(self._showtimes[(m[0], d, r, s)]):
                            print('  Showtime %i: %s' % (s, m[0]))
        
        if self._solution_count >= self._solution_limit:
            print('Stop search after %i solutions' % self._solution_limit)
            self.StopSearch()

    def solution_count(self):
        return self._solution_count

def scheduling():
    movies = list(Movie.objects.filter(
        publish_date__lte=datetime.datetime.now(),
    ).values_list(
        'name',
        'num_save',
    ))

    num_showtimes = 6
    all_showtimes = range(num_showtimes)

    num_days = 3
    all_days = range(num_days)

    branches = Branch.objects.all()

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

        # Each showtime is assigned to exactly one movie in the schedule period.
        for day in all_days:
            for room in all_rooms:
                for showtime in all_showtimes:
                    model.AddExactlyOne(showtimes[(movie[0], day, room, showtime)] for movie in movies)


        # Each movie is shown at least one showtime per day.
        for movie in movies:
            for day in all_days:
                model.AddAtLeastOne(showtimes[(movie[0], day, room, showtime)] 
                            for showtime in all_showtimes for room in all_rooms)
        
        sum_showtimes = num_showtimes * num_days * num_rooms


        # Calculate sum of marked numbers of all movies
        sum_marked = 0
        for movie in movies:
            sum_marked += movie[1] if movie[1]!=0 else 1


        # Min of showtimes of a movie is depend on number of mark
        for movie in movies:
            num_showtime_shown = []

            for day in all_days:
                for room in all_rooms:
                    for showtime in all_showtimes:
                        num_showtime_shown.append(showtimes[(movie[0], day, room, showtime)])

            min_showtimes_per_movie = movie[1] * sum_showtimes // sum_marked
            model.Add(min_showtimes_per_movie <= sum(num_showtime_shown))



        # Creates the solver and solve.
        solver = cp_model.CpSolver()
        solver.parameters.linearization_level = 0

        # Enumerate all solutions.
        solver.parameters.enumerate_all_solutions = True

        # Display the first solutions.
        solution_limit = 1
        solution_printer = MoviesPartialSolutionPrinter(
            showtimes,
            movies,
            num_days,
            all_rooms,
            num_showtimes,
            solution_limit
        )

        solver.Solve(model, solution_printer)

        # Statistics.
        print('\nStatistics')
        print('  - conflicts      : %i' % solver.NumConflicts())
        print('  - branches       : %i' % solver.NumBranches())
        print('  - wall time      : %f s' % solver.WallTime())
        print('  - solutions found: %i' % solution_printer.solution_count())
