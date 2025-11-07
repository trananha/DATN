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
    const res = [];
    for (let i = 0; i < rows; i++) {
        res.push(seats.slice(i*rows, i*rows + cols))
    }
    return res;

}