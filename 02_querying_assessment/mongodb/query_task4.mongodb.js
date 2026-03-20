// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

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
// 3. Stage แรก ใช้ $group
//  3.1 ค่า _id ให้ใส่เป็น null เพื่อเลือก Collection ทั้งหมด
// 3.2 ตั้งชื่อ field ว่า total_price เพื่อให้แส้งชื่อนี้
// 3.3 ใช้ Query $sum แล้วดำเนินการ field total_price เพื่อให้รวมค่าทั้งหมด
// 4. Stage 2 ใช้คำสั่ง $project เพื่อให้แสดงเฉพาะค่า total_price

use("chrome-burger-db");

db.orders.aggregate([
    { $group:{
        _id: null,
        total_price:{ $sum:"$total_price"}
    }},
    {$project:{
        _id:0,
        total_price:1
    }},
]);