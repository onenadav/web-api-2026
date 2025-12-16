const express=require('express');//חיבור לספריית אקספרס שמאפשרת ניהול שרתי אינטרנט
const app=express();//יצירת אפליקציה חדשה באמצעות אקספרס

const router=express.Router();//יצירת ראוטר חדש לניהול ניתובים
//נגדיר ניתובים עבור הישות מוצר
router.get('/',(req,res)=>{
res.status(200).json({msg:'get all products'});
});//טיפול בבקשות get לנתיב/product
router.post('/',(req,res)=>{});//טיפול בבקשות post לנתיב /product הוספת מוצר חדש
router.get('/:id',(req,res)=>{});//טיפול בבקשות get לנתיב product/:id שליפת מוצר לפי מזהה
router.put('/:id',(req,res)=>{});//טיפול בבקשות put לנתיב /product/:id עדכון מוצר קיים לפי מזהה
router.delete('/:id',(req,res)=>{});//טיפול בבקשות delete לנתיב /product/:id מחיקת מוצר לפי מזהה

app.use('/',router);//רישום הראוטר באפליקציה תחת הנתיב /product
   
//http://localhost:5050/product

module.exports=app;//ייצוא האפליקציה החוצה לשימוש בקבצים אחרים
