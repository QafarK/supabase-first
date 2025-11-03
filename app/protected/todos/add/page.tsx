"use client";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

const AddTodo = () => {
  const [formData, setFormData] = useState({});
  const supabase = createClient();

  const saveTodo = async () => {
    try {
      const { error } = await supabase.from("todos").insert(formData);
      if (error) throw new Error("Failed to create todo: ", error);

      alert("New todo created!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <input
        onChange={(e) => {
          setFormData((prevState) => ({ ...prevState, title: e.target.value }));
        }}
        type="text"
        placeholder="Enter title"
      />

      <input
        onChange={(e) => {
          setFormData((prevState) => ({
            ...prevState,
            description: e.target.value,
          }));
        }}
        type="text"
        placeholder="Enter description"
      />

      <button onClick={saveTodo}>Send</button>
    </div>
  );
};

export default AddTodo;
