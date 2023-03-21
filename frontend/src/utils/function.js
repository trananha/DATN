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