const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const jwtUtils = require("jsonwebtoken");
const jwtInterceptor = require("./jwt-interceptor");


const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const utilisateurs = [
  {
    email: "a@a.com",
    password: "root",
    admin: true,    
  },
  {
    email: "b@b.com",
    password: "root",
    admin: false,
  },
  {     
    email: "c@c.com", 
    password: "qwerty", 
    admin: false,   
  },
];

const produits = [ 
  { 
      id: 1, 
      nom: "KALLAX", 
      prix: 69.99, 
      url: "https://www.ikea.com/fr/fr/images/products/kallax-etagere-blanc__0644757_pe702939_s5.jpg", 
  }, 
  { 
    id: 2, 
    nom: "EKET", 
    prix: 15, 
    url: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQBgUdyicj25xdK8F7A_paSm9HSjXhOQ5PyPLRHydjMSzcwJ9WyIQKQMWXsZVlDOuIlxs7sCdQ2BfVPgAX5Dgk8V8cJ_-N4Z0rxWrxeng6LLNoz_BLkeG-F", 
  }, 
  { 
    id: 3, 
    nom: "LACK", 
    prix: 16.99, 
    url: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQCb0jwugKcGBRAHtOvM9kq9jfv7RKhYzADK9BGMWm-9GfwLogwDu2tdTY_uAL0yHbOGgqnLfpPeK_2stIFbiSEGbajA1sf5i_k09jiH4xEFqkCQG5qrWs8CQ", 
  }, 
  { 
    id: 4, 
    nom: "LAGKAPTEN", 
    prix: 239.97, 
    url: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQVe3GusymAn3x2jYl0N8Gv4uunsvncaDvRAwShsg2v2yIII8DrpT4d68h4CSIY13v2u3Pfp0PMJcW7u4RTIiDuhj-2mzz2-G9_aGMhka2CcbQMNnuYF7mM_Q", 
  },  
  { 
    id: 5, 
    nom: "BILLY", 
    prix: 149.97, 
    url: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSIm9cFEDZcu3Kebdfx_9DDPRcMamLLXOKMiFAR3a4kvVJ0vX9GG-mz_itM50IXF5hxuqrOwZso3_BX0DFpT-sUozD_OKYQz7K7gK_lAuDutGNspCFBUXXoaw", 
  }, 
  { 
    id: 6, 
    nom: "GLOSTAD", 
    prix: 149.0, 
    url: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRKHZoVrHSMw-HWgHlB7fIQNCX4U-uWvLxqXEfWot08N_tgdn2lPBHYVT5xKJ_dWel7jVvKMTqSEX2N9-sDyMd2w-KMb9lsxu3KFQo2bZtgjnARbwzDe-OGZwU", 
  }, 
  { 
    id: 7, 
    nom: "SONGESAND", 
    prix: 149.0, 
    url: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTYwMsWEfmg8tiOZuaSrayoEM_-TIdK6fMiqBgyNjemhovwVnTSCkKRLHOT5Ru9ba4Ul-hNpmeP4k0iJVkhacrpJN-0bJeCzKf-A_6NfmPC2K5agoraFgXbFFk", 
  }, 
  { 
    id: 8, 
    nom: "MICKE", 
    prix: 89.0, 
    url: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ6pu5qVk8e5-TtFGTfxUG0x2ZScSyQy81XTvUdU5hqolRPOPh63xOuXEAglM_aZEbSK7N6_Yr2j3mz68ImCFwRr4E2dDn5OqHtOmmJjN1Qy-74V1sczUZsEj4", 
  }, 
  { 
    id: 9, 
    nom: "HUVUDSPELARE", 
    prix: 59.99, 
    url: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR2p3niVeFfQfRHdM7v5OOl3_ExKAhm6gLvOW1j9Ng11RgvDok749EMFDX2L_WwRjJP38HcekVcFjZ2s07-_XD4RLUx-iwiUrBwbkZS5sWtwf20tBoUkfnd-vo", 
  }, 
];

const sessions = [
  {
    nom: "DFS 24 - 26",
    createur: "a@a.com",        
    produits: [2, 3, 1, 2],     
    participants: [
      { 
        utilisateur: "b@b.com", 
        reponses: [10.5, 100]
      },
      { 
        utilisateur: "c@c.com", 
        reponses: [17.5, 98]
      },
    ],
  }
];


app.post("/connexion", (req, res) => {
  const utilisateur = req.body;

  if (
    utilisateurs.find(
      (u) =>
        u.email === utilisateur.email && u.password === utilisateur.password,
    )
  ) {
    const jwt = jwtUtils.sign({ sub: utilisateur.email }, "azerty");

    return res.json({ jwt });
  }

  return res.status(401).send();
});

app.get("/session", jwtInterceptor, (req, res) => {
  const email = req.user.sub;
  const utilisateur = utilisateurs.find((u) => u.email === email);
  res.json(sessions);
});

app.post("/createsession", jwtInterceptor, (req, res) => {
  const email = req.user.sub;
  const utilisateur = utilisateurs.find((u) => u.email === email);

  if (!utilisateur || !utilisateur.admin) {
    return res.status(403).send("Accès refusé");
  }

  const { nom } = req.body;
  if (!nom || nom.trim() === "") {
    return res.status(400).send("Nom de session requis");
  }

  const produitsMelanges = [...produits].sort(() => Math.random() - 0.5);
  const produitsChoisis = produitsMelanges.slice(0, 4).map((p) => p.id);

  const nouvelleSession = {
    nom: nom.trim(),
    createur: email,
    produits: produitsChoisis,
    participants: [],
  };

  sessions.push(nouvelleSession);
  res.status(201).json(nouvelleSession);
})


// Rejoindre une session
app.post("/session/:nom/rejoindre", jwtInterceptor, (req, res) => {
  const email = req.user.sub;
  const session = sessions.find((s) => s.nom === req.params.nom);

  if (!session) return res.status(404).send("Session introuvable");

  const dejaDedans = session.participants.find((p) => p.utilisateur === email);
  if (!dejaDedans) {
    session.participants.push({ utilisateur: email, reponses: [] });
  }
  console.log(session);

  res.json({session, email});
});

// Proposer un prix
app.post("/session/:nom/reponse", jwtInterceptor, (req, res) => {
  const email = req.user.sub;
  const { prix } = req.body;

  if (prix === undefined || isNaN(prix) || prix < 0) {
    return res.status(400).send("Prix invalide");
  }

  const session = sessions.find((s) => s.nom === req.params.nom);
  if (!session) return res.status(404).send("Session introuvable");

  const participant = session.participants.find((p) => p.utilisateur === email);
  if (!participant) return res.status(403).send("Vous n'avez pas rejoint cette session");

  const indexQuestion = participant.reponses.length;
  if (indexQuestion >= session.produits.length) {
    return res.status(400).send("Toutes les questions ont déjà été répondues");
  }

  const produitId = session.produits[indexQuestion];
  const produit = produits.find((p) => p.id === produitId);
  const points = Math.max(0, 100 - Math.abs(produit.prix - prix));

  participant.reponses.push(prix);

  console.log(participant);

  res.json({
    prixReel: produit.prix,
    points: Math.round(points),
    termine: participant.reponses.length === session.produits.length,
  });
});

// Récupérer un produit
app.get("/produit/:id", jwtInterceptor, (req, res) => {
  const produit = produits.find((p) => p.id === parseInt(req.params.id));
  if (!produit) return res.status(404).send("Produit introuvable");
  res.json(produit);
});

//Classement
app.get("/session/:nom/classement", jwtInterceptor, (req, res) => {
  const session = sessions.find((s) => s.nom === req.params.nom);
  if (!session) return res.status(404).send("Session introuvable");

  const classement = session.participants
    .filter((p) => p.reponses.length === session.produits.length)
    .map((p) => {
      const totalPoints = p.reponses.reduce((acc, prix, index) => {
        const produit = produits.find((pr) => pr.id === session.produits[index]);
        return acc + Math.max(0, 100 - Math.abs(produit.prix - prix));
      }, 0);

      return { utilisateur: p.utilisateur, points: Math.round(totalPoints) };
    })
    .sort((a, b) => b.points - a.points);

  res.json(classement);
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});