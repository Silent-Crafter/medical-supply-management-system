# Medical Supply Management System

This system is for a B2B service. It allows a buissines to place orders of medicines and register shops


# PRE-REQUISITES

- MySQL
- Node.js (version Iron(v20) and up)
- Npm

# RUNNING

1. Create a database named medical in the myqsl server:
```sql
mysql> CREATE DATABASE medical;
```

2. Load the medical.sql dump into the server:
```sh
$ mysql -u<username> -p<password> medical < medical.sql
```
Note: replace `<username>` and `<password>` with the your mysql server's credentials

3. Edit `.env` file and verify all the environment variables

4. Run the application using node
```sh
$ node app.js
```

