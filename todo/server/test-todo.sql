drop table if exists tasks;
drop table if exists account;

create table tasks(
    id serial primary key,
    description varchar(255) not null
);

create table account (
    id serial primary key,
    email varchar(50) not null unique,
    password varchar(255) not null
);

insert into tasks (description) values ('my test task');
insert into tasks (description) values ('my other test task');
