import { API_URL, getResponse } from "./utils";

export const getAllMovies = async () => {
    const url = API_URL + 'movies/all/';
    const token = JSON.parse(localStorage.getItem("token"));
    let result;
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }: {
        'Content-Type': 'application/json',
    }
   
    await fetch(url, {
        mode: 'cors',
        method: 'GET',
        headers: header
    })
        .then(res => {
            return res.json();
        })
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result; 
    
}


export const getPublishedMovies = async (is_published) => {
    const url = API_URL + 'movies/publish/';
    const token = JSON.parse(localStorage.getItem("token"));
    let result;
    const data = JSON.stringify({
        is_published
    })
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }: {
        'Content-Type': 'application/json',
    }
   
    await fetch(url, {
        mode: 'cors',
        method: 'POST',
        headers: header,
        body: data
    })
        .then(res => {
            return res.json();
        })
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result; 
    
}

export const getMoviesByTag = async (tag, token) => {
    const url = API_URL + 'movies/tag/';
    const data = JSON.stringify({
        tag: tag
    })
    let result;
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }: {
        'Content-Type': 'application/json',
    }
   
    await fetch(url, {
        mode: 'cors',
        method: 'POST',
        headers: header,
        body: data
    })
        .then(res => {
            return res.json();
        })
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result; 
    
}

export const getMoviesSimilar = async (id, token) => {
    const url = API_URL + 'movies/similar/';
    const data = JSON.stringify({
        movie_id: id
    })
    let result;
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }: {
        'Content-Type': 'application/json',
    }
   
    await fetch(url, {
        mode: 'cors',
        method: 'POST',
        headers: header,
        body: data
    })
        .then(res => {
            return res.json();
        })
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result; 
    
}

export const getSortedMovies = async (sort_by, token) => {
    const url = API_URL + 'movies/sorted/';
    const data = JSON.stringify({
        sort_by
    })
    let result;
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }: {
        'Content-Type': 'application/json',
    }
   
    await fetch(url, {
        mode: 'cors',
        method: 'POST',
        headers: header,
        body: data
    })
        .then(res => {
            return res.json();
        })
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result; 
    
}

export const getDetailMovie = async (id) => {
    const url = API_URL + 'movies/detail/';
    const token = JSON.parse(localStorage.getItem("token"));
    let result;
    const data = JSON.stringify({
        movie_id: id
    })
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }: {
        'Content-Type': 'application/json',
    }
    await fetch(url, {
        mode: 'cors',
        method: 'POST',
        headers: header,
        body: data
    })
        .then(res => res.json())
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result;
}

export const getSavedMovies = async () => {
    const url = API_URL + 'movies/saved/';
    const token = JSON.parse(localStorage.getItem("token"))
    let result;
    await fetch(url, {
        mode: 'cors',
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
    })
        .then(res => res.json())
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result;
}

export const getRecommendMovies = async () => {
    const url = API_URL + 'movies/recommend/';
    const token = JSON.parse(localStorage.getItem("token"))
    let result;
    await fetch(url, {
        mode: 'cors',
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
    })
        .then(res => res.json())
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result;
}

export const addMovie = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"))
    const url = API_URL + 'movies/create/';
    const formData = new FormData();
    let res
    for (const value in data) {
        formData.append(value, data[value]);
    }
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: formData,
        headers: {
            'Authorization': 'Bearer ' + token
        },

    })
        .then(res => (res).json())
        .then(
            results => {
                res = getResponse(results, results.error);
                return res
            }
        )
        .catch(
            error => {
                res = getResponse(null, error);
                return res
            }
        )
    return res;
}


export const addPicture = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"))
    const url = API_URL + "attachment/create/";
  
    const formData = new FormData();
    for (const value in data) {
      formData.append(value, data[value]);
    }
    let res;
    await fetch(url, {
      method: "POST",
      mode: 'cors',
      headers: {
        'Authorization': "Bearer " + token,
      },
      body: formData,
    })
      .then((res) => res.json())
      .then((results) => {
        res = getResponse(results, results.error);
      })
      .catch((error) => {
        res = getResponse(null, error);
      });
    return res;
  };
  
export const editMovie = async (data) => {
    const url = API_URL + 'movies/edit/';
    
    const token = JSON.parse(localStorage.getItem("token"));
    const formData = new FormData();
    let res
    for (const value in data) {
        formData.append(value, data[value]);
    }
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: formData,
        headers: {
            'Authorization': 'Bearer ' + token
        },

    })
        .then(res => (res).json())
        .then(
            results => {
                res = getResponse(results, results.error);
                return res
            }
        )
        .catch(
            error => {
                res = getResponse(null, error);
                return res
            }
        )
    return res;
}

  
export const statistic = async (data) => {
    const url = API_URL + 'movies/statistics/';
    
    const stringData = JSON.stringify(data)
    let res
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: stringData,
        headers: {
            'Content-Type': 'application/json',
        },

    })
        .then(res => (res).json())
        .then(
            results => {
                res = getResponse(results, results.error);
                return res
            }
        )
        .catch(
            error => {
                res = getResponse(null, error);
                return res
            }
        )
    return res;
}


