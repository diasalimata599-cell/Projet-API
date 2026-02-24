import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  // État pour stocker la liste des utilisateurs
  const [listOfUser, setListOfUser] = useState([]);

  // useEffect se déclenche au chargement du composant
  useEffect(() => {
    // Appel API pour récupérer les utilisateurs
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        // On enregistre les données dans l'état
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération :", error);
      });
  }, []); // [] pour exécuter une seule fois

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Liste des utilisateurs</h1>
      <ul style={styles.list}>
        {listOfUser.map((user) => (
          <li key={user.id} style={styles.card}>
            <h2>{user.name}</h2>
            <p>Email : {user.email}</p>
            <p>Téléphone : {user.phone}</p>
            <p>Entreprise : {user.company.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Un peu de style pour embellir
const styles = {
  container: {
    textAlign: "center",
    backgroundColor: "#f4f4f9",
    padding: "20px",
    minHeight: "100vh",
  },
  title: {
    color: "#333",
  },
  list: {
    listStyle: "none",
    padding: 0,
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    margin: "10px",
    padding: "15px",
    width: "250px",
    textAlign: "left",
  },
};

export default UserList;