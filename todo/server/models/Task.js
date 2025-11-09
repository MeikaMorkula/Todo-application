import { pool } from "../helper/db.js";

const selectAllTasks = async () => {
  return await pool.query("SELECT * FROM tasks");
};

const insertTask = async (description) => {
  return await pool.query(
    "insert into tasks (description) values ($1) returning *",
    [description]
  );
};

const deleteTask = async (id) => {
  return await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id])
}

export { selectAllTasks, insertTask, deleteTask };
