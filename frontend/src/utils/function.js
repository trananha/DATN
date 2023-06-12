export const groupShowtimes = showtimes => {
    const res = []
    const map = {};
    showtimes.forEach(showtime => {
        const temp = {};
        if (!map[showtime.branch]) {
            map[showtime.branch] = [];
            temp[showtime.branch] = map[showtime.branch];
            temp.name = showtime.branch
            res.push(temp);
        }
        map[showtime.branch].push(showtime)
    });
    return res;
}

export const groupSeats = (seats, cols, rows) => {
    

    
    let rowSeats = [];
    console.log(rows, cols)
    for (let i = 0; i < rows; i++) {
        rowSeats[i] = [];
    }
    for (let i = 0; i < cols*rows; i++) {
        const row = parseInt(seats[i].chair.name[0]);
        rowSeats[row - 1].push(seats[i]);
    }

    for (let i = 0; i < rows; i++) {
        rowSeats[i].sort((a, b) => {
            const nameA = a.chair.name;
            const nameB = b.chair.name;

            if (nameA < nameB) return -1;
            else if (nameA > nameB) return 1;
            else return 0;
        });
    }
    return rowSeats




}

export const compareDate = (date1, date2) => {
    // 11-05-2023 19-05-2023
    const day1 = parseInt(date1.slice(0, 2));
    const day2 = parseInt(date2.slice(0, 2));

    const month1 = parseInt(date1.slice(3, 5));
    const month2 = parseInt(date2.slice(3, 5));

    const year1 = parseInt(date1.slice(6));
    const year2 = parseInt(date2.slice(6));
 
    if (year2 > year1) return true;
    else if (year2 < year1) return false;
    else {
        if (month2 > month1) return true;
        else if (month2 < month1) return false;
        else {
            if (day2 >= day1) return true;
            else return false;
        }
    }
}