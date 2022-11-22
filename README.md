# DATN - Backend

## Run backend server

Create a virtual environment outside of repository folder with command:
**py -m venv venv**

After the venv has been created, activate the virtual environment using command:
**.\venv\Scripts\Activate.ps1**

Go to project folder:
**cd backend/cinema**

Install Django with command:
**pip install -r requirements.txt**

Migrate to apply the models that have changed:
**py manage.py migrate**

Run the server:
**py manage.py runserver**


# DATN- Frontend

## Run frontend 
Go to frontend folder:
**cd frontend**

Install AntDesign:
**npm install antd**

Run React project by command:
**npm start**