CREATE DATABASE blog_management;

USE blog_management;

CREATE TABLE blogs(
	id int auto_increment primary key,
    title varchar(255) not null,
    description text not null, 
    image varchar(255) not null,
    publish_date date not null, 
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp on update current_timestamp
);
show tables;
describe blogs;
