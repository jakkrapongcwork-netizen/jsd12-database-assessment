-- Task 3: Staff Performance Review
-- At the end of the month, the owner wants to reward the hardest-working cashiers.
-- To decide fairly, they want to see how many orders each staff member has processed,
-- with the busiest staff member appearing at the top of the list.
--
-- Hint: Write a query to find the total number of orders processed by each staff member.
-- The result should show the staff member's full name (concatenated) and their total order count,
-- ordered by the count in descending order.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task3_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- 1. ดูไฟล์ 02_staff.sql และ 06_orders.sql
-- 2. เลือกข้อมูลทั้งหมดจากตาราง Staff ก่อนและ ใช้ INNER JOIN เพื่อ JOIN PK จากตาราง Staff ที่มีข้อมูลเหมือนกับ FK จากตาราง Orders.staff_id เพื่อใช้ดูข้อมูลที่ต้องการจาก 2 ตาราง อย่าง ชื่อ กับ Order ที่พนักงานคนนั้นๆ ทำร่วมกันได้
-- 3. เลือก Column Staff.first_name กับ Staff.last_name จากตาราง Staff หลังจากนั้น ใช้คำสั่ง COUNT Orders.order_id จากตาราง Orders เพื่อนับจำนวน Order ที่พนักงานคนนั้นๆทำ Oder นั้น และสร้าง Column ใหม่เป็นชื่อ order_count เพื่อสร้าง Column ใหม่ที่ใช้เก็บข้อมูลที่ COUNT และเลือกให้แสดงข้อมูล โดยสร้างเป็นกลุ่มข้อมูลตาม Staff.staff_id เพื่อแสดงตาม staff_id ของพนักงานคนนั้นๆ ที่มีการทำ Order
-- 4. สั่งให้เรียงลำดับจากมากไปน้อย
-- 5. เลือกให้แสดง 1 พนักงาน ที่ทำงานยุ่งที่สุด

SELECT
    Staff.first_name,
    Staff.last_name,
    COUNT(Orders.order_id) AS order_count
FROM Staff
JOIN Orders ON Staff.staff_id = Orders.staff_id
GROUP BY Staff.staff_id
ORDER BY order_count DESC
LIMIT 1;
