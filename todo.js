"use strict";

const day = "thusday";
let todo;

if (day === "monday") {
  todo = "deep learning and pratical sessions of coding";
} else if (day === "tuesday") {
  todo = "write and rewrite codes to build real life systems";
} else if (day === "wednesday" || day === "thursday") {
  todo = "go to coding events and meetup";
} else if (day === "friday") {
  todo = "learn new system and implment it in your programming skill";
} else if (day === "saturday" || day === "sunday") {
  todo = "work on building or my already built applications";
} else {
  todo = "Invalid day!";
}

console.log(todo);
