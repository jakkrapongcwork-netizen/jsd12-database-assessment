-- Task 4: Supplier Dependency Check
-- The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
-- Before deciding whether to source from an alternative supplier, they need to know exactly
-- which ingredients depend on that supplier, so they can assess the impact on the menu.
--
-- Hint: Write a query to find the names of all ingredients supplied by 'Freshest Farm Produce'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task4_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking:
-- 1. เลือกดูตาราง Suppliers เพื่อดูว่ามี Supplier เจ้าไหนบ้าง
-- 2. เลือกข้อมูลทั้งหมดจากตาราง Ingredients ก่อน และ ใช้ INNER JOIN เพื่อ JOIN PK จากตาราง Suppliers.supplier_id ที่มีข้อมูลเหมือนกับ FK จากตาราง Ingredients..supplier_id เพื่อใช้ดูข้อมูลที่ต้องการจาก 2 ตาราง
-- 3. เลือก name, stock_level, และ unit จากตาราง Ingredients และ name จากตาราง Suppliers หลังจากนั้นใช้คำสั่ง WHERE ที่ Suppliers.name แล้วหาเลือกเฉพาะ Freshest Farm Produce Supplier เพื่อจะดูข้อมูลวัตถุดิบที่ซื้อจาก Supplier เจ้านี้
-- 4. อาจจะ ให้เรียงลำดับ Ingredients.stock_level จากน้อยไปมาก เพื่อให้ดูข้อมูลง่ายขึ้น ถึงแม้ว่าหน่วย unit จะไม่เหมือนกันก็ตสม

SELECT 
    Ingredients.name,
    Ingredients.stock_level,
    Ingredients.unit,
    Suppliers.name
FROM Ingredients
JOIN Suppliers ON Suppliers.supplier_id = Ingredients.supplier_id
WHERE Suppliers.name = 'Freshest Farm Produce'
ORDER BY Ingredients.stock_level ASC;