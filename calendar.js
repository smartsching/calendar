"use strict";
const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    // get today's date
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const todayDate = today.getDate();

    // show the month and year at the top
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    getElement("#month_year").textContent = monthNames[month] + " " + year;

    // find what day of the week the 1st is on (0 = Sunday)
    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay();

    // find the last day of the month
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    let html = "<tr>";

    // add empty cells before the 1st
    for (let i = 0; i < startDay; i++) {
        html += "<td></td>";
    }

    // add a cell for each day of the month
    let dayOfWeek = startDay;
    for (let day = 1; day <= daysInMonth; day++) {
        if (day == todayDate) {
            html += "<td class='today'>" + day + "</td>";
        } else {
            html += "<td>" + day + "</td>";
        }
        dayOfWeek++;

        // start a new row after Saturday
        if (dayOfWeek == 7 && day < daysInMonth) {
            html += "</tr><tr>";
            dayOfWeek = 0;
        }
    }

    // add empty cells after the last day
    while (dayOfWeek < 7) {
        html += "<td></td>";
        dayOfWeek++;
    }
    html += "</tr>";

    // add the rows to the calendar table
    getElement("#calendar").innerHTML += html;
});