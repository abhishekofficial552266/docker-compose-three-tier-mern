import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_BASE_URL = "http://52.90.156.1:5050";

export default function Record() {
  const [form, setForm] = useState({
    name: "",
    position: "",
    level: "",
  });

  const [isNew, setIsNew] = useState(true);
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const id = params.id?.toString();
      if (!id) return;

      setIsNew(false);

      const response = await fetch(`${API_BASE_URL}/record/${id}`);

      if (!response.ok) {
        const message = `An error has occurred: ${response.statusText}`;
        console.error(message);
        return;
      }

      const record = await response.json();
      if (!record) {
        console.warn(`Record with id ${id} not found`);
        navigate("/");
        return;
      }

      setForm(record);
    }

    fetchData();
    return;
  }, [params.id, navigate]);

  function updateForm(value) {
    return setForm((prev) => {
      return { ...prev, ...value };
    });
  }

  async function onSubmit(e) {
    e.preventDefault();

    const newRecord = { ...form };

    if (isNew) {
      // CREATE
      await fetch(`${API_BASE_URL}/record`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newRecord),
      });
    } else {
      // UPDATE
      await fetch(`${API_BASE_URL}/record/${params.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newRecord),
      });
    }

    setForm({ name: "", position: "", level: "" });
    navigate("/");
  }

  return (
    <div>
      <h3 className="text-lg font-semibold p-4">
        {isNew ? "Create New Record" : "Update Record"}
      </h3>

      <form onSubmit={onSubmit} className="border rounded-lg overflow-hidden p-4">
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            className="border rounded w-full py-2 px-3"
            value={form.name}
            onChange={(e) => updateForm({ name: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Position</label>
          <input
            type="text"
            className="border rounded w-full py-2 px-3"
            value={form.position}
            onChange={(e) => updateForm({ position: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Level</label>
          <select
            className="border rounded w-full py-2 px-3"
            value={form.level}
            onChange={(e) => updateForm({ level: e.target.value })}
            required
          >
            <option value="">Select level</option>
            <option value="Intern">Intern</option>
            <option value="Junior">Junior</option>
            <option value="Senior">Senior</option>
          </select>
        </div>

        <div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
