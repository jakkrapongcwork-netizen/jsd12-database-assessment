// Task 1: Budget Meal Deal
// The owner wants to introduce a budget-friendly meal deal promotion and needs to identify
// which menu items could be included. To qualify, an item must be priced under $10.00,
// so they can offer good value without cutting too deep into margins.
//
// Hint: Write a query to find all menu items in the menu_items collection that have a price less than 10.00.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task1_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// 1. เปิดดู Collection menu_items ใน MogoDB Extension
// 2. ใช้คำสั่ง use("chrome-burger-db"); เพื่อเรียกใช้งาน Database
// 3. พิมพ์คำสั่ง เข้าไปที่ chrome-burger-db Database Collection menu_items และใช้ Query find()
// 4. เลือกไปที่ Field price
// 5. ใช้ Query $ls เพื่อ เลือกดู price ที่ราคาน้อยกว่า $10.00
// 6. อาจจะ ใช้ Query sort เพื่อเรียงลำดับข้อมูลจากราคาน้อยไปมาก เพื่อให้ดูข้อมูลง่ายขึ้น

use("chrome-burger-db");

db.menu_items.find({price:{$lt:10.00}}).sort({ price:1});