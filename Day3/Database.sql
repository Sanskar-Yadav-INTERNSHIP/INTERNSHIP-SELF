Show tables;
create database dkte_db;
use dkte_db;
create table students(
    rollno int,
    name VARCHAR(20),
    email VARCHAR(50),
    city VARCHAR(15),
);

-- crud operation (Create , read, Update, delete)

select * from students;

insert into students(rollno, name, email, city) values(1,"Anil","anil@gmail.com","mumbai");
insert into students(rollno, name, email, city) values(2,"Mukesh","mukesh@gmail.com","pune");

update students set city= "mumbai" where rollno=2;
update students set city= "pune " where rollno=1;

delete from students where rollno= 1;




