// Task 2: Shift Activity Report
// Jane Doe has an upcoming performance review and the manager wants to look at her order history
// ahead of the meeting. They only need to see when each order was placed and what it was worth —
// no other details are required for this particular review.
//
// Hint: Write a query to find all orders handled by the staff member "Jane Doe".
// Your query should only return the order_date and total_price fields for these orders.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task2_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1. เปิดดู Collection orders ใน MogoDB Extension
// 2. ใช้คำสั่ง use("chrome-burger-db"); เพื่อเรียกใช้งาน Database
// 3. พิมพ์คำสั่ง เข้าไปที่ chrome-burger-db Database Collection orders และโดยใช้ Aggregation Pipeline
// 4. Stage แรก ใช้ $match เพื่อหา Collection ที่ชื่อ 'staff.first_name':'Jane','staff.last_name':'Doe'
// 5. Stage 2 ใช้ $unwind เพื่อแตก items array ออกมาเป็น Object
// 6. Stage 3 ใช้ $project เพื่อระบุ field ที่จะแสดง
// 7. อาจจะทำ Stage 4 เพื่อ เรียงลำดับวันที่ให้ข้อมูลเรียงจากวันที่น้อยไปมาก

use("chrome-burger-db");

// db.orders.find(
//     {'staff.first_name':'Jane','staff.last_name':'Doe'},
//     {
//         _id:0,
//         order_date:1,
//         $in:[items.price]
//     }
// );

db.orders.aggregate([
    {$match: {'staff.first_name':'Jane','staff.last_name':'Doe'}},
    {$unwind: "$items"},
    {$project : {
        _id:0,
        // 'staff.first_name':1,
        // 'staff.last_name':1,
        order_date:1,
        'items.price':1}},
    { $sort: {order_date: 1 } }
]);