import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
}).promise()

export async function getKelas() {
    const [rows] = await pool.query('SELECT * FROM produk_kelas');
    return rows;
}

export async function getKelasById(id) {
    const [rows] = await pool.query(`
    SELECT * 
    FROM produk_kelas 
    WHERE class_id = ?
    `, [id]);
    return rows;
}

export async function createKelas(kelas) {
    const [result] = await pool.query(`
    INSERT INTO produk_kelas (class_name, description, price, tutor_id, category_id, difficulty_level, duration_hours, thumbnail_url, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [kelas.class_name, kelas.description, kelas.price, kelas.tutor_id, kelas.category_id, kelas.difficulty_level, kelas.duration_hours, kelas.thumbnail_url, kelas.is_active]);
    const id = result.insertId;
    return getKelasById(id);
}

export async function updateKelas(id, kelas) {
    await pool.query(`
    UPDATE produk_kelas 
    SET class_name = ?, description = ?, price = ?, tutor_id = ?, category_id = ?, difficulty_level = ?, duration_hours = ?, thumbnail_url = ?, is_active = ?
    WHERE class_id = ?
    `, [kelas.class_name, kelas.description, kelas.price, kelas.tutor_id, kelas.category_id, kelas.difficulty_level, kelas.duration_hours, kelas.thumbnail_url, kelas.is_active, id]);
    return getKelasById(id);
}

export async function deleteKelas(id) {
    const [result] = await pool.query(`
    DELETE FROM produk_kelas 
    WHERE class_id = ?
    `, [id]);
    return result.affectedRows > 0;
}

// Insert test data
// const result = await createKelas({
//     class_name: 'Test Class',
//     description: 'Test Description',
//     price: 99.99,
//     tutor_id: 1,
//     category_id: 1,
//     difficulty_level: 'beginner',
//     duration_hours: 20,
//     thumbnail_url: null,
//     is_active: 1
// });
// console.log(result);

// Template JSON
// {
// 	"class_name": "Test Class",
//     "description": "Test Description",
//     "price": 99.99,
//     "tutor_id": 1,
//     "category_id": 1,
//     "difficulty_level": "beginner",
//     "duration_hours": 20,
//     "thumbnail_url": null,
//     "is_active": 1
// }
