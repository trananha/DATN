# DATN - Backend

## Run backend server

Create a virtual environment outside of repository folder with command:
**py -m venv venv**

Activate the virtual environment using command:
**.\venv\Scripts\Activate.ps1**

Install Django with command:
**py -m pip install Django**

Make migrations to apply the models that have changed:
**cd backend/cinema**
**py manage.py makemigrations**

Run the server:
**py manage.py runserver**
