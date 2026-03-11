const BASE_URL = "http://localhost:5000/api";

export const getCompanies = async () => {
  const res = await fetch(`${BASE_URL}/companies`);
  return res.json();
};

export const getCompanyById = async (id) => {
  const res = await fetch(`${BASE_URL}/companies/${id}`);
  return res.json();
};

export const markAsSolved = async (data) => {
  const res = await fetch(`${BASE_URL}/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const getCompaniesProgress = async () => {
  const res = await fetch(`${BASE_URL}/companies-progress`);
  return res.json();
};

export const signup = async (data) => {
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const loginUser = async (data) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const updateProfile = async (data) => {
  const res = await fetch(`${BASE_URL}/update-profile`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const changePassword = async (data) => {
  const res = await fetch(`${BASE_URL}/change-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const deleteAccount = async (data) => {
  const res = await fetch(`${BASE_URL}/delete-account`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
};