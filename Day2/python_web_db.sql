create database python_web_db;
use python_web_db;
drop table user;
SHOW databases;

create table user( id int primary key auto_increment,
	first_name varchar(50) not null,
	last_name varchar(50) not null,
	email varchar(100) unique not null,
	phone varchar(15) unique,
	city varchar(50) not null,
	role varchar(20) default 'STAFF',
	is_active boolean default TRUE,
	created_at timestamp default current_timestamp);
  
  select * from user;
insert into user(first_name,last_name,email,phone,city,
role) values ("Rahul", "Patil", "rahul@example.com", "9000000001", "Pune", "ADMIN"),
("Priya", "Sharma", "priya@example.com", "9000000002", "Mumbai", "STAFF"),
("Amit", "Deshmukh", "amit@example.com", "9000000003", "Pune", "STAFF"),
("Sneha", "Joshi", "sneha@example.com", "9000000004", "Nashik", "STAFF"),
("Rohan", "Shinde", "rohan@example.com", "9000000005", "Mumbai", "ADMIN"),
("Neha", "Pawar", "neha@example.com", "9000000006", "Pune", "STAFF"),
("Akash", "Kadam", "akash@example.com", "9000000007", "Nagpur", "STAFF"),
("Pooja", "Jadhav", "pooja@example.com", "9000000008", "Kolhapur", "STAFF"),
("Aditya", "More", "aditya@example.com", "9000000009", "Pune", "STAFF"),
("Sakshi", "Kulkarni", "sakshi@example.com", "9000000010", "Mumbai", "ADMIN");

insert into user(first_name,last_name,email,phone,city,
role) value ("Rahul", "Patil", "ravi@example.com", "9000000011", "Sangli", "ADMIN");
select * from user; 
 
select first_name, last_name,email, phone from user;
select * from user where city = "pune";
select * from user where role = "ADMIN"; 
SELECT * FROM user WHERE city = 'pune' AND role = 'STAFF' AND is_active = TRUE;
select * from user  order by first_name asc;
select * from user order by id desc limit 5;
update user set city = 'Nagpur' where id = 2;
update user set first_name = 'Sanskar', last_name = 'Yadav' ,
Phone = 1234000009 where id = 3; 
update user set role  ='ADMIN' WHERE ID = 4;
UPDATE USER SET IS_ACTIVE = FALSE WHERE ID IN (5, 6, 7);

SELECT * FROM USER WHERE IS_ACTIVE = FALSE; 
SET SQL_SAFE_UPDATES = 0;
DELETE FROM USER WHERE IS_ACTIVE = FALSE; 
select * from user where IS_ACTIVE = true;
truncate table user;
INSERT INTO user
(first_name, last_name, email, phone, city, role)
VALUES
('Karan', 'Patil', 'karan@example.com', '9000000011', 'Pune', 'STAFF');
select * from user;
