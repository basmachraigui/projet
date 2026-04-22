const mongoose=require("mongoose");
const schema=mongoose.Schema;

const productSchema = new schema({
  
  nomproduit:String,
  imageproduit:String,
  description:String,
  prix:Number,
  categorie:String, enum: [
 "Décoration",
 "Bijoux",
 "Poterie",
 "Bougies artisanales",
 "Produits en bois"
],
  quantité: Number,
  artisan: String 

});

const Product = mongoose.model('Product', productSchema);
module.exports=Product