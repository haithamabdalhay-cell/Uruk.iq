// Built-in catalog sourced from URUK's product sheet (prices are never displayed; price > 0 maps to Available)
export const DEFAULT_CATALOG_CSV = `Category,Item No.,Product Name,Unit,Pack Quantity,Price
URUK Roastery,1,URUK Espresso Blend 1kg,Piece,1,"1"
URUK Roastery,2,URUK Espresso Blend 1kg,Carton,10,"1"
Powders / ZUMA,1,ZUMA DARK HOT CHOCOLATE 1kg,Piece,1,0
Powders / ZUMA,2,ZUMA DARK HOT CHOCOLATE 1kg,Carton,8,0
Powders / ZUMA,3,Zuma Drak Hot Chocolate,Piece,1,0
Powders / ZUMA,4,Zuma Drak Hot Chocolate,Carton,8,0
Powders / ZUMA,5,Zuma Original Hot Chocolate,Piece,1,0
Powders / ZUMA,6,Zuma Original Hot Chocolate,Carton,8,0
Powders / ZUMA,7,Zuma Spiced Chai,Piece,1,"30,000"
Powders / ZUMA,8,Zuma Spiced Chai,Carton,4,0
Powders / ZUMA,9,Zuma Vanilla Chai,Piece,1,"30,000"
Powders / ZUMA,10,Zuma Vanilla Chai,Carton,4,0
Powders / ZUMA,11,Zuma White Hot Chocolate,Piece,1,0
Powders / ZUMA,12,Zuma White Hot Chocolate,Carton,8,0
Dreamy,1,Dreamy Banana,Piece,1,0
Dreamy,2,Dreamy Banana,Carton,6,0
Dreamy,3,Dreamy Blackberry,Piece,1,0
Dreamy,4,Dreamy Blackberry,Carton,6,0
Dreamy,5,Dreamy Blueberry,Piece,1,0
Dreamy,6,Dreamy Blueberry,Carton,6,0
Dreamy,7,Dreamy Coconut,Piece,1,0
Dreamy,8,Dreamy Coconut,Carton,6,0
Dreamy,9,Dreamy Green apple,Piece,1,0
Dreamy,10,Dreamy Green apple,Carton,6,0
Dreamy,11,Dreamy Kiwi,Piece,1,0
Dreamy,12,Dreamy Kiwi,Carton,6,0
Dreamy,13,Dreamy mango,Piece,1,0
Dreamy,14,Dreamy mango,Carton,6,0
Dreamy,15,Dreamy Passion fruit,Piece,1,0
Dreamy,16,Dreamy Passion fruit,Carton,6,0
Dreamy,17,Dreamy Peach,Piece,1,0
Dreamy,18,Dreamy Peach,Carton,6,0
Dreamy,19,Dreamy Pineapple,Piece,1,0
Dreamy,20,Dreamy Pineapple,Carton,6,0
Dreamy,21,Dreamy Raspberry,Piece,1,0
Dreamy,22,Dreamy Raspberry,Carton,6,0
Dreamy,23,Dreamy Strawberry,Piece,1,0
Dreamy,24,Dreamy Strawberry,Carton,6,0
IL DOGE Syrups,1,IL DOGE -MINT 700ml,Piece,1,0
IL DOGE Syrups,2,IL DOGE -MINT 700ml,Carton,6,0
IL DOGE Syrups,3,IL DOGE STRAWBERRY 700ml,Piece,1,"14,000"
IL DOGE Syrups,4,IL DOGE STRAWBERRY 700ml,Carton,6,"84,000"
IL DOGE Syrups,5,IL DOGE-BASIL 700ml,Piece,1,"14,000"
IL DOGE Syrups,6,IL DOGE-BASIL 700ml,Carton,6,"84,000"
IL DOGE Syrups,7,IL DOGE-BLACKBERRY 700ml,Piece,1,"14,000"
IL DOGE Syrups,8,IL DOGE-BLACKBERRY 700ml,Carton,6,"84,000"
IL DOGE Syrups,9,IL DOGE-BLUE CURACAO 700ml,Piece,1,"14,000"
IL DOGE Syrups,10,IL DOGE-BLUE CURACAO 700ml,Carton,6,"84,000"
IL DOGE Syrups,11,IL DOGE-BLUEBERRY 700ml,Piece,1,"14,000"
IL DOGE Syrups,12,IL DOGE-BLUEBERRY 700ml,Carton,6,"84,000"
IL DOGE Syrups,13,IL DOGE-BUBBLE GUM 700ml,Piece,1,"14,000"
IL DOGE Syrups,14,IL DOGE-BUBBLE GUM 700ml,Carton,6,"84,000"
IL DOGE Syrups,15,IL DOGE-CARAMEL 700ml,Piece,1,"14,000"
IL DOGE Syrups,16,IL DOGE-CARAMEL 700ml,Carton,6,"84,000"
IL DOGE Syrups,17,IL DOGE-CARAMEL FREE SUGAR 700ml,Piece,1,0
IL DOGE Syrups,18,IL DOGE-CARAMEL FREE SUGAR 700ml,Carton,6,0
IL DOGE Syrups,19,IL DOGE-CHAI TEA 700ml,Piece,1,"14,000"
IL DOGE Syrups,20,IL DOGE-CHAI TEA 700ml,Carton,6,"84,000"
IL DOGE Syrups,21,IL DOGE-CHERRY 700ml,Piece,1,"14,000"
IL DOGE Syrups,22,IL DOGE-CHERRY 700ml,Carton,6,"84,000"
IL DOGE Syrups,23,IL DOGE-CHOCOLATE COOKIES 700ml,Piece,1,0
IL DOGE Syrups,24,IL DOGE-CHOCOLATE COOKIES 700ml,Carton,6,0
IL DOGE Syrups,25,IL DOGE-CINNAMON 700ml,Piece,1,"14,000"
IL DOGE Syrups,26,IL DOGE-CINNAMON 700ml,Carton,6,"84,000"
IL DOGE Syrups,27,IL DOGE-COCONUT 700ml,Piece,1,"14,000"
IL DOGE Syrups,28,IL DOGE-COCONUT 700ml,Carton,6,"84,000"
IL DOGE Syrups,29,IL DOGE-ELDERFLOWER FREE SUGER 700ml,Piece,1,0
IL DOGE Syrups,30,IL DOGE-ELDERFLOWER FREE SUGER 700ml,Carton,6,0
IL DOGE Syrups,31,IL DOGE-GINGER 700ml,Piece,1,"14,000"
IL DOGE Syrups,32,IL DOGE-GINGER 700ml,Carton,6,"84,000"
IL DOGE Syrups,33,IL DOGE-GREEN APPLE 700ml,Piece,1,"14,000"
IL DOGE Syrups,34,IL DOGE-GREEN APPLE 700ml,Carton,6,"84,000"
IL DOGE Syrups,35,IL DOGE-GRENADINE 700ml,Piece,1,"14,000"
IL DOGE Syrups,36,IL DOGE-GRENADINE 700ml,Carton,6,"84,000"
IL DOGE Syrups,37,IL DOGE-HAZELNUT 700ml,Piece,1,"14,000"
IL DOGE Syrups,38,IL DOGE-HAZELNUT 700ml,Carton,6,"84,000"
IL DOGE Syrups,39,IL DOGE-HAZELNUT FREE SUGAR 700ml,Piece,1,0
IL DOGE Syrups,40,IL DOGE-HAZELNUT FREE SUGAR 700ml,Carton,6,0
IL DOGE Syrups,41,IL DOGE-IRISH 700ml,Piece,1,"14,000"
IL DOGE Syrups,42,IL DOGE-IRISH 700ml,Carton,6,"84,000"
IL DOGE Syrups,43,IL DOGE-LEMON 700ml,Piece,1,"14,000"
IL DOGE Syrups,44,IL DOGE-LEMON 700ml,Carton,6,"84,000"
IL DOGE Syrups,45,IL DOGE-LEMON TEA 700ml,Piece,1,"14,000"
IL DOGE Syrups,46,IL DOGE-LEMON TEA 700ml,Carton,6,"84,000"
IL DOGE Syrups,47,IL DOGE-LYCHEE 700ml,Piece,1,0
IL DOGE Syrups,48,IL DOGE-LYCHEE 700ml,Carton,6,0
IL DOGE Syrups,49,IL DOGE-MANGO 700ml,Piece,1,0
IL DOGE Syrups,50,IL DOGE-MANGO 700ml,Carton,6,0
IL DOGE Syrups,51,IL DOGE-MANGO FREE SUGER 700ml,Piece,1,0
IL DOGE Syrups,52,IL DOGE-MANGO FREE SUGER 700ml,Carton,6,0
IL DOGE Syrups,53,IL DOGE-MELON 700ml,Piece,1,"14,000"
IL DOGE Syrups,54,IL DOGE-MELON 700ml,Carton,6,"84,000"
IL DOGE Syrups,55,IL DOGE-MOJITO 700ml,Piece,1,"14,000"
IL DOGE Syrups,56,IL DOGE-MOJITO 700ml,Carton,6,"84,000"
IL DOGE Syrups,57,IL DOGE-PASSION FRUIT 700ml,Piece,1,"14,000"
IL DOGE Syrups,58,IL DOGE-PASSION FRUIT 700ml,Carton,6,"84,000"
IL DOGE Syrups,59,IL DOGE-PEACH 700ml,Piece,1,"14,000"
IL DOGE Syrups,60,IL DOGE-PEACH 700ml,Carton,6,"84,000"
IL DOGE Syrups,61,IL DOGE-PEACH TEA 700ml,Piece,1,"14,000"
IL DOGE Syrups,62,IL DOGE-PEACH TEA 700ml,Carton,6,"84,000"
IL DOGE Syrups,63,IL DOGE-PINA COLADA,Piece,1,"14,000"
IL DOGE Syrups,64,IL DOGE-PINA COLADA,Carton,6,"84,000"
IL DOGE Syrups,65,IL DOGE-PISTACHIO 700ml,Piece,1,"14,000"
IL DOGE Syrups,66,IL DOGE-PISTACHIO 700ml,Carton,6,"84,000"
IL DOGE Syrups,67,IL DOGE-POMEGRANATE,Piece,1,"14,000"
IL DOGE Syrups,68,IL DOGE-POMEGRANATE,Carton,6,"84,000"
IL DOGE Syrups,69,IL DOGE-RASPERRY 700ml,Piece,1,0
IL DOGE Syrups,70,IL DOGE-RASPERRY 700ml,Carton,6,0
IL DOGE Syrups,71,IL DOGE-ROSE 700ml,Piece,1,0
IL DOGE Syrups,72,IL DOGE-ROSE 700ml,Carton,6,0
IL DOGE Syrups,73,IL DOGE-SAFFRON 700ml,Piece,1,0
IL DOGE Syrups,74,IL DOGE-SAFFRON 700ml,Carton,6,0
IL DOGE Syrups,75,IL DOGE-SALTED CARAMEL 700ml,Piece,1,"14,000"
IL DOGE Syrups,76,IL DOGE-SALTED CARAMEL 700ml,Carton,6,"84,000"
IL DOGE Syrups,77,IL DOGE-STRAWBERRY FREE SUGER 700ml,Piece,1,0
IL DOGE Syrups,78,IL DOGE-STRAWBERRY FREE SUGER 700ml,Carton,6,0
IL DOGE Syrups,79,IL DOGE-TIRAMISU 700ml,Piece,1,"14,000"
IL DOGE Syrups,80,IL DOGE-TIRAMISU 700ml,Carton,6,"84,000"
IL DOGE Syrups,81,IL DOGE-VANILLA 700ml,Piece,1,"14,000"
IL DOGE Syrups,82,IL DOGE-VANILLA 700ml,Carton,6,"84,000"
IL DOGE Syrups,83,IL DOGE-VANILLA FREE SUGER 700ml,Piece,1,0
IL DOGE Syrups,84,IL DOGE-VANILLA FREE SUGER 700ml,Carton,6,0
IL DOGE Syrups,85,IL-DOGE LAVANDA,Piece,1,0
IL DOGE Syrups,86,IL-DOGE LAVANDA,Carton,6,0
Iced Tea Syrups,1,Sweetbird Jasmine Lime Iced Tea,Piece,1,"17,750"
Iced Tea Syrups,2,Sweetbird Jasmine Lime Iced Tea,Carton,6,"106,500"
Iced Tea Syrups,3,Sweetbird Passionfruit Lemon Iced Tea,Piece,1,"17,750"
Iced Tea Syrups,4,Sweetbird Passionfruit Lemon Iced Tea,Carton,6,"102,000"
Iced Tea Syrups,5,Sweetbird Peach Ice Tea,Piece,1,"17,750"
Iced Tea Syrups,6,Sweetbird Peach Ice Tea,Carton,6,"102,000"
Iced Tea Syrups,7,Sweetbird Raspberry Iced Tea,Piece,1,"17,750"
Iced Tea Syrups,8,Sweetbird Raspberry Iced Tea,Carton,6,"102,000"
Iced Tea Syrups,9,Sweetbird Watermelon Iced Green Tea,Piece,1,"17,750"
Iced Tea Syrups,10,Sweetbird Watermelon Iced Green Tea,Carton,6,"106,500"
Sugar-Free Syrups,1,Sweetbird Suagar-free Lemon Iced Tea,Piece,1,"18,500"
Sugar-Free Syrups,2,Sweetbird Suagar-free Lemon Iced Tea,Carton,6,"106,500"
Sugar-Free Syrups,3,Sweetbird Sugar- Free Caramel,Piece,1,"18,500"
Sugar-Free Syrups,4,Sweetbird Sugar- Free Caramel,Carton,6,"111,000"
Sugar-Free Syrups,5,Sweetbird Sugar-Free Hazelnut,Piece,1,"18,500"
Sugar-Free Syrups,6,Sweetbird Sugar-Free Hazelnut,Carton,6,"111,000"
Sugar-Free Syrups,7,Sweetbird Sugar-Free Salted Caramel,Piece,1,"18,500"
Sugar-Free Syrups,8,Sweetbird Sugar-Free Salted Caramel,Carton,6,"111,000"
Sugar-Free Syrups,9,Sweetbird Sugar-Free Vanilla,Piece,1,"18,500"
Sugar-Free Syrups,10,Sweetbird Sugar-Free Vanilla,Carton,6,"111,000"
Regular Syrups,1,Seewtbird Peach,Piece,1,"19,500"
Regular Syrups,2,Seewtbird Peach,Carton,6,"102,000"
Regular Syrups,3,Sweertbird Mint,Piece,1,"19,500"
Regular Syrups,4,Sweertbird Mint,Carton,6,"102,000"
Regular Syrups,5,Sweertbird pistachio,Piece,1,"19,500"
Regular Syrups,6,Sweertbird pistachio,Carton,6,"102,000"
Regular Syrups,7,Sweetbird Almod,Piece,1,"19,500"
Regular Syrups,8,Sweetbird Almod,Carton,6,"106,500"
Regular Syrups,9,Sweetbird Blueberry,Piece,1,"19,500"
Regular Syrups,10,Sweetbird Blueberry,Carton,6,"102,000"
Regular Syrups,11,Sweetbird Brown Suger,Piece,1,"19,500"
Regular Syrups,12,Sweetbird Brown Suger,Carton,6,"106,500"
Regular Syrups,13,Sweetbird Cane Suger,Piece,1,"19,500"
Regular Syrups,14,Sweetbird Cane Suger,Carton,6,"106,500"
Regular Syrups,15,Sweetbird Caramel,Piece,1,"19,500"
Regular Syrups,16,Sweetbird Caramel,Carton,6,"102,000"
Regular Syrups,17,Sweetbird Caramel-250ml,Piece,1,0
Regular Syrups,18,Sweetbird Caramel-250ml,Carton,6,0
Regular Syrups,19,Sweetbird Chai Syrup,Piece,1,"19,500"
Regular Syrups,20,Sweetbird Chai Syrup,Carton,6,"111,000"
Regular Syrups,21,Sweetbird Cherry,Piece,1,"19,500"
Regular Syrups,22,Sweetbird Cherry,Carton,6,"102,000"
Regular Syrups,23,Sweetbird Chocolate,Piece,1,"19,500"
Regular Syrups,24,Sweetbird Chocolate,Carton,6,"106,500"
Regular Syrups,25,Sweetbird Cinnamon,Piece,1,"19,500"
Regular Syrups,26,Sweetbird Cinnamon,Carton,6,"102,000"
Regular Syrups,27,Sweetbird Coconut,Piece,1,"19,500"
Regular Syrups,28,Sweetbird Coconut,Carton,6,"102,000"
Regular Syrups,29,Sweetbird Cookie Dough,Piece,1,"17,750"
Regular Syrups,30,Sweetbird Cookie Dough,Carton,6,"106,500"
Regular Syrups,31,Sweetbird Dragon fruit and papaya,Piece,1,"19,500"
Regular Syrups,32,Sweetbird Dragon fruit and papaya,Carton,6,"102,000"
Regular Syrups,33,Sweetbird English Toffee,Piece,1,"19,500"
Regular Syrups,34,Sweetbird English Toffee,Carton,6,"102,000"
Regular Syrups,35,Sweetbird French Vanilla,Piece,1,"19,500"
Regular Syrups,36,Sweetbird French Vanilla,Carton,6,"106,500"
Regular Syrups,37,Sweetbird Gingerbread,Piece,1,"19,500"
Regular Syrups,38,Sweetbird Gingerbread,Carton,6,"106,500"
Regular Syrups,39,Sweetbird Grenadine,Piece,1,"19,500"
Regular Syrups,40,Sweetbird Grenadine,Carton,6,"102,000"
Regular Syrups,41,Sweetbird Hazelnut,Piece,1,"19,500"
Regular Syrups,42,Sweetbird Hazelnut,Carton,6,"102,000"
Regular Syrups,43,Sweetbird Honeycomb,Piece,1,"19,500"
Regular Syrups,44,Sweetbird Honeycomb,Carton,6,"106,500"
Regular Syrups,45,Sweetbird Iced Tea,Piece,1,"17,750"
Regular Syrups,46,Sweetbird Iced Tea,Carton,6,"106,500"
Regular Syrups,47,Sweetbird Irish Cream,Piece,1,"19,500"
Regular Syrups,48,Sweetbird Irish Cream,Carton,6,"106,500"
Regular Syrups,49,Sweetbird Lemonade,Piece,1,"19,500"
Regular Syrups,50,Sweetbird Lemonade,Carton,6,"102,000"
Regular Syrups,51,Sweetbird Lime,Piece,1,"17,750"
Regular Syrups,52,Sweetbird Lime,Carton,6,"106,500"
Regular Syrups,53,Sweetbird Mango,Piece,1,"19,500"
Regular Syrups,54,Sweetbird Mango,Carton,6,"102,000"
Regular Syrups,55,Sweetbird Mince Pie,Piece,1,"19,500"
Regular Syrups,56,Sweetbird Mince Pie,Carton,6,"102,000"
Regular Syrups,57,Sweetbird Mojito Mint,Piece,1,"19,500"
Regular Syrups,58,Sweetbird Mojito Mint,Carton,6,"102,000"
Regular Syrups,59,Sweetbird Pineapple,Piece,1,"19,500"
Regular Syrups,60,Sweetbird Pineapple,Carton,6,"102,000"
Regular Syrups,61,Sweetbird Pink Guava and Lime,Piece,1,"19,500"
Regular Syrups,62,Sweetbird Pink Guava and Lime,Carton,6,"102,000"
Regular Syrups,63,Sweetbird Popcorn,Piece,1,"17,750"
Regular Syrups,64,Sweetbird Popcorn,Carton,6,"106,500"
Regular Syrups,65,Sweetbird Praline,Piece,1,"19,500"
Regular Syrups,66,Sweetbird Praline,Carton,6,"102,000"
Regular Syrups,67,Sweetbird Pumpkin Spice,Piece,1,"19,500"
Regular Syrups,68,Sweetbird Pumpkin Spice,Carton,6,"102,000"
Regular Syrups,69,Sweetbird raspberry,Piece,1,"19,500"
Regular Syrups,70,Sweetbird raspberry,Carton,6,0
Regular Syrups,71,Sweetbird Raspberry and pomegranate Lemonade,Piece,1,"19,500"
Regular Syrups,72,Sweetbird Raspberry and pomegranate Lemonade,Carton,6,"102,000"
Regular Syrups,73,Sweetbird Rose,Piece,1,"19,500"
Regular Syrups,74,Sweetbird Rose,Carton,6,"102,000"
Regular Syrups,75,Sweetbird Salted caramel,Piece,1,"19,500"
Regular Syrups,76,Sweetbird Salted caramel,Carton,6,"102,000"
Regular Syrups,77,Sweetbird Smores,Piece,1,"19,500"
Regular Syrups,78,Sweetbird Smores,Carton,6,"102,000"
Regular Syrups,79,Sweetbird Speculoos,Piece,1,"17,750"
Regular Syrups,80,Sweetbird Speculoos,Carton,6,"106,500"
Regular Syrups,81,Sweetbird Strawberry,Piece,1,"19,500"
Regular Syrups,82,Sweetbird Strawberry,Carton,6,"102,000"
Regular Syrups,83,Sweetbird Toasted Marshmallow,Piece,1,"19,500"
Regular Syrups,84,Sweetbird Toasted Marshmallow,Carton,6,"102,000"
Regular Syrups,85,Sweetbird Toffee Nut,Piece,1,"19,500"
Regular Syrups,86,Sweetbird Toffee Nut,Carton,6,"102,000"
Regular Syrups,87,Sweetbird vanilla,Piece,1,"19,500"
Regular Syrups,88,Sweetbird vanilla,Carton,6,"102,000"
Regular Syrups,89,Sweetbird Watermelon,Piece,1,"19,500"
Regular Syrups,90,Sweetbird Watermelon,Carton,6,"102,000"
Regular Syrups,91,Sweetbird White Chocolate,Piece,1,"19,500"
Regular Syrups,92,Sweetbird White Chocolate,Carton,6,"102,000"
Equipment,93,جهاز قهوة تركية,Piece,1,0
IL DOGE Sauces,1,IL DOGE-SAUCE CARAMEL 1.89L,Piece,1,0
IL DOGE Sauces,2,IL DOGE-SAUCE CARAMEL 1.89L,Carton,4,0
IL DOGE Sauces,3,IL DOGE-SAUCE DARK CHOCOLATE 1.89L,Piece,1,0
IL DOGE Sauces,4,IL DOGE-SAUCE DARK CHOCOLATE 1.89L,Carton,4,0
IL DOGE Sauces,5,IL DOGE-SAUCE WHITE CHOCOLATE 1.89L,Piece,1,0
IL DOGE Syrups / Sauces,6,IL DOGE-SAUCE WHITE CHOCOLATE 1.89L,Carton,4,0
Sauces / ZUMA,1,Zuma Caramel Sauce,Piece,1,0
Sauces / ZUMA,2,Zuma Caramel Sauce,Carton,4,0
Sauces / ZUMA,3,Zuma Dark Chocolate Sauce,Piece,1,0
Sauces / ZUMA,4,Zuma Dark Chocolate Sauce,Carton,4,0
Sauces / ZUMA,5,Zuma White Chocolate Sauce,Piece,1,0
Frappe,1,Sweetbird Caffe Frappe Vegan 1kg,Piece,1,0
Frappe,2,Sweetbird Caffe Frappe Vegan 1kg,Carton,4,0
Frappe,3,Sweetbird Chocolate Frappe,Piece,1,0
Frappe,4,Sweetbird Chocolate Frappe,Carton,4,0
Frappe,5,Sweetbird Sticky Toffee Frappe 1kg,Piece,1,0
Frappe,6,Sweetbird Sticky Toffee Frappe 1kg,Carton,4,0
Frappe,7,Sweetbird Vanilla-Bean Frappe Vegan 1kg,Piece,1,0
Frappe,8,Sweetbird Vanilla-Bean Frappe Vegan 1kg,Carton,4,0
Turkish Coffee,1,قهوة تركية N,Piece,1,0
Turkish Coffee,2,قهوة تركية S,Piece,1,0
MORENO Coffee,1,MORENO ESPRESSO NAPOLETANO CAPS,Piece,1,0
MORENO Coffee,2,MORENO ESPRESSO NAPOLETANO CAPS,Carton,100,0
MORENO Coffee,3,MORENO EXTRA BAR Caffe,Piece,1,0
MORENO Coffee,4,MORENO EXTRA BAR Caffe,Carton,6,0
MORENO Coffee,5,MORENO GRAN MISCELA BAR Caffe,Piece,1,0
MORENO Coffee,6,MORENO GRAN MISCELA BAR Caffe,Carton,6,0
MORENO Coffee,7,MORENO NESPRESSO AROMA TOP,Piece,1,0
MORENO Coffee,8,MORENO NESPRESSO AROMA TOP,Carton,22,0
MORENO Coffee,9,MORENO SUPER BAR Caffe,Piece,1,0
MORENO Coffee,10,MORENO SUPER BAR Caffe,Carton,6,0
MORENO Coffee,11,MORENO TOP ESPRESSO CAFFE 111,Piece,1,0
MORENO Coffee,12,"MORENO TOP ESPRESSO Caffe,1kg",Piece,1,0
MORENO Coffee,13,"MORENO TOP ESPRESSO Caffe,1kg",Carton,6,0
Turkish Coffee,14,نص كيلو قهوة تركية,Piece,1,0
Matcha,1,ZUMA Matcha Powder,Piece,1,"30,000"
Matcha,2,ZUMA Matcha Powder,Carton,10,0`;
