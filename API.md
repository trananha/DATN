# 1. MOVIE APIs

## 1.1. Get all movies

- url: http://host/movies/all/

- method: GET

## 1.2. Edit publish date of a movie

- url: http://host/movies/edit_date/

- method: POST

- body (Json):

** "movie_uid": string - required

** "publish_day": integer - optional

** "publish_month": integer - optional

** "publish_year": integer - optional

## 1.3. Get detail of a movie

- url: http://host/movies/detail/

- method: GET

** "movie_uid": string - required