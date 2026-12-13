import express from 'express';

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        name:"dotNovi",
        description:"Notitie-applicatie voor de Novi Devops leerlijn",
        author: "Ismail",

    });
});


export default router;