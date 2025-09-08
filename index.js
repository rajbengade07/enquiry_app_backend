const express=require("express");
const cors=require("cors");
const {MongoClient}=require("mongodb");
const nodemailer=require("nodemailer");

const app=express();
app.use(cors());
app.use(express.json());

app.post("/save",(req,res)=>{
    const url="mongodb+srv://rajbengade_db_user:BkRW0y1xy9Urw4yj@enquiry-data.b4b30if.mongodb.net/?retryWrites=true&w=majority&appName=enquiry-data";
    const con=new MongoClient(url);
    const db=con.db("enquiry_app");
    const coll=db.collection("en_app");
    const doc={"name":req.body.name,"phone":req.body.phone,"query":req.body.query};
    coll.insertOne(doc)
    .then(result =>
    {
        let transporter=nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:"rajbengade@gmail.com",
                pass:"zkdecuydtqxhtgos"
            }
        });

        let mailOptions={
            from:"rajbengade@gmail.com",
            to:"bengaderaj2@gmail.com",
            subject:"Enquiry from " + req.body.name,
            text:"phone = "+ req.body.phone + "query = " + req.body.query
        };
        transporter.sendMail(mailOptions,(error,info)=>{
            if(error){
                console.log(error);
                return res.status(500).json(error);
            }else{
                return res.status(200).json("mail send");
            }
        });
    })
    .catch(error => res.send(error));

});

app.listen(9000,()=>{console.log("ready @ 9000");});