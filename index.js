let a = 2
let b = 2
let c = 3
let d = 2

if(a > b && a > c && a > d && d < a && d < b && d < c){
  console.log("a es el mayor de todos y d es el menor de todos")
} else if(b > a && b > c && b > d && c < a && c < b && c < d){
  console.log("b es el mayor de todos y c es menor de todos")
} else if( c > a && c > b && c > d && b < a && b < c && b < d){
  console.log("c es el moyor de todos y b es el menor de todos")
}else if(d > a && d > b && d > c && a < b && a < c && a < d){
  console.log("d es el mayor de todos y a es el menor de todos")

}else if(a < b && a < c && a < d && d > a && d > b && d > c){
  console.log("a es el menor de todos y d es el mayor de todos")
}else if(b < a && b < c && b < d && c > a && c > b && c > d){
  console.log("b es el menor de todos y c es mayor de todos")
}else if( c < a && c < b && c < d && b > a && b > c && b > d){
  console.log("c es el menor de todos y b es el mayor de todos")
}else if(d < a && d < b && d < c && a > b && a > c && a > d){
  console.log("d es el menor de todos y a es el mayor de todos")

} else if(a > b && a > c && a > d && c < a && c < b && c < d){
  console.log("a es el mayor de todos y c es el menor de todos")
} if(a > b && a > c && a > d && b < a && b < c && b < d){
  console.log("a es el mayor de todos y b es el menor de todos")
}else if(b > a && b > c && b > d && d < a && d < b && d < c){
  console.log("b es el mayor de todos y d es menor de todos")
} else if(b > a && b > c && b > d && a < b && a < c && a < d){
  console.log("b es el mayor de todos y a es menor de todos")
} else if( c > a && c > b && c > d && d < a && d < b && d < c){
  console.log("c es el moyor de todos y d es el menor de todos")
}else if( c > a && c > b && c > d && a < b && a < c && a < d){
  console.log("c es el moyor de todos y a es el menor de todos")
}else if(d > a && d > b && d > c && b < a && b < c && b < d){
  console.log("d es el mayor de todos y b es el menor de todos")
} else if(d > a && d > b && d > c && c < a && c < b && c < d){
  console.log("d es el mayor de todos y c es el menor de todos")

}else if ( a == b && a == c && a > d){
  console.log("a,b y c son iguales y mayores que d y d es el menor")
}else if (a == b && a == d && a > c){
  console.log("a,b y d son iguales y meyores que c y c es el menor")
}else if (a == c && a == d && a > b){
  console.log("a,c y d son iguales y mayores que b y b es el menor")
}else if (b == c && b == d && b > a){
  console.log("b,c y d son iguales y mayores que a y a es el menor")
} else if (b == a && b == d && b > c){
  console.log("b,a y d son iguales y mayores que c y c es el menor")
}else if (b == a && b == c && b > d){
  console.log("b,a y c son iguales y mayores que d y d es el menor")
}else if (c == a && c == b && c > d){
  console.log("c,a y b son iguales y mayores que d y d es el menor")
}else if (c == a && c == d && c > b){
  console.log("c,a y d son iguales y mayores que b y b es el menor")
}else if (c == b && c == d && c > a){
  console.log("c,b y d son iguales y mayores que a y a es el menor")
}else if(d == a && d == b && d > c){
  console.log("d,a y b son iguales y mores que c y c es el menor")
}else if(d == a && d == c && d > b){
  console.log("d,a y c son iguales y mores que b y b es el menor")
}else if(d == b && d == c && d > a){
  console.log("d,b y c son iguales y mores que a y a es el menor")
}

else if ( a == b && a == c && a < d){
  console.log("a,b y c son iguales y menores que d y d es el meyor")
}else if (a == b && a == d && a < c){
  console.log("a,b y d son iguales y menores que c y c es el meyor")
}else if (a == c && a == d && a < b){
  console.log("a,c y d son iguales y manores que b y b es el meyor")
}else if (b == c && b == d && b < a){
  console.log("b,c y d son iguales y manores que a y a es el meyor")
} else if (b == a && b == d && b < c){
  console.log("b,a y d son iguales y manores que c y c es el meyor")
}else if (b == a && b == c && b < d){
  console.log("b,a y c son iguales y manores que d y d es el meyor")
}else if (c == a && c == b && c < d){
  console.log("c,a y b son iguales y manones que d y d es el meyor")
}else if (c == a && c == d && c < b){
  console.log("c,a y d son iguales y manores que b y b es el meyor")
}else if (c == b && c == d && c < a){
  console.log("c,b y d son iguales y manores que a y a es el meyor")
}else if (d == b && d == c && d < a){
  console.log("d,b y c son iguales y manores que a y a es el meyor")
}else if (d == a && d == c && d < b){
  console.log("d,a y c son iguales y manores que b y b es el meyor")
}else if (d == a && d == b && d < c){
  console.log("d,a y b son iguales y manores que c y c es el meyor")
}

 else if(a == b && a < c && c < d){
  console.log("a y b son iguales pero menores que c y d, d es el mayor de todos")
 }else if(a == b && a < c && a < d && c > a && c > d  ){
  console.log("a y b son iguales pero menores que c y d, c es el mayor de todos")
 }else if( a == c && a < b && a < d && b > a && b > d ){
  console.log("a y c son iguales pero menores que b y d, b es el mayor de todos")
 }else if(b == c && b < a && b < d && a > b && a > d){
  console.log("b y c son iguales pero menores que a y d, a es el mayor de todos")
 }else if(b == a && b < c && b < d && c > b && c > d){
  console.log("b y a son iguales pero menores que c y d, c es el mayor de todos")
 } else if(b == a && b < c && b < d && d > b && d > c){
  console.log("b y a son iguales pero menores que c y d, d es el mayor de todos")
 } else if(c == a && c < b && c < d && b > c && b > d){
  console.log("c y a son iguales pero menores que b y d, b es el mayor de todos")
 }else if(c == a && c < b && c < d && d > b && d > c){
  console.log("c y a son iguales pero menores que b y d, d es el mayor de todos")
 } else if(c == b && c < a && c < d && a > c && a > d){
  console.log("c y b son iguales pero menores que a y d, a es el mayor de todos")
 } else if(d == b && d < a && d < c && a > c && a > d){
  console.log("d y b son iguales pero menores que a y b, a es el mayor de todos")
 } else if(d == a && d < b && d < c && b > c && b > d){
  console.log("d y a son iguales pero menores que b y c, b es el mayor de todos")
 } else if(d == a && d < b && d < c && c > b && c > d){
  console.log("d y a son iguales pero menores que b y c, c es el mayor de todos")
 }else if(d == c && d < b && d < a && a > b && a > c){
  console.log("d y c son iguales pero menores que a y b, a es el mayor de todos")
 }else if(d == c && d < a && d < b && b > a && b > c){
  console.log("d y c son iguales pero menores que a y b, b es el mayor de todos")
 }else if(c == d && c < b && c < a && a > b && a > d){
  console.log("d y c son iguales pero menores que a y b, a es el mayor de todos")
 }else if(c == d && c < a && c < b && b > a && b > d){
  console.log("d y c son iguales pero menores que a y b, b es el mayor de todos")
 }else if(d == b && d < a && d < c && c > a && c > d){
  console.log("d y b son iguales pero meores que a y c, c es el mayor de todos") 
 }

  else if(a == b && a > c && c > d){
  console.log("a y b son iguales pero meyores que c y d, d es el manor de todos")
 }else if(a == b && a > c && a > d && c < a && c < d  ){
  console.log("a y b son iguales pero meyores que c y d, c es el manor de todos")
 }else if( a == c && a > b && a > d && b < a && b < d ){
  console.log("a y c son iguales pero meyores que b y d, b es el manor de todos")
 }else if(b == c && b > a && b > d && a < b && a < d){
  console.log("b y c son iguales pero meyores que a y d, a es el manor de todos")
 }else if(b == a && b > c && b > d && c < b && c < d){
  console.log("b y a son iguales pero meyores que c y d, c es el manor de todos")
 } else if(b == a && b > c && b > d && d < b && d < c){
  console.log("b y a son iguales pero meyores que c y d, d es el manor de todos")
 } else if(c == a && c > b && c > d && b < c && b < d){
  console.log("c y a son iguales pero meyores que b y d, b es el manor de todos")
 }else if(c == a && c > b && c > d && d < b && d < c){
  console.log("c y a son iguales pero meyores que b y d, d es el manor de todos")
 } else if(c == b && c > a && c > d && a < c && a < d){
  console.log("c y b son iguales pero meyores que a y d, a es el manor de todos")
 } else if(d == b && d > a && d > c && a < c && a < d){
  console.log("d y b son iguales pero meyores que a y b, a es el manor de todos")
 }else if(d == b && d > a && d > c && c < a && c < d){
  console.log("d y b son iguales pero meyores que a y c, c es el manor de todos") 
 }

else if(d == a && d > b && d > c && b < c && b < d){
  console.log("d y a son iguales pero meyores que b y c, b es el manor de todos")
 } else if(d == a && d > b && d > c && c < b && c < d){
  console.log("d y a son iguales pero meyores que b y c, c es el manor de todos")
 }else if(d == c && d > b && d > a && a < b && a < c){
  console.log("d y c son iguales pero meyores que a y b, a es el manor de todos")
 }else if(d == c && d > a && d > b && b < a && b < c){
  console.log("d y c son iguales pero meyores que a y b, b es el manor de todos")
 }else if(c == d && c > b && c > a && a < b && a < d){
  console.log("d y c son iguales pero meyores que a y b, a es el manor de todos")
 }else if(c == d && c > a && c > b && b < a && b < d){
  console.log("d y c son iguales pero meyores que a y b, b es el manor de todos")
 }

 else if( a == b && a < c && c == d){
  console.log("a y b son iguales menores que c y d y ellos son mayores")
 }else if( a == c && a < b && b == d){
  console.log("a y c son iguales menores que b y d y ellos son mayores")
 }else if( a == d && a < b && b == c){
  console.log("a y d son iguales menores que b y c y ellos son mayores")
 }else if( b == a && b < c && c == d){
  console.log("b y a son iguales menores que c y d y ellos son mayores")
 }else if( b == c && b < a && a == d){
  console.log("b y c son iguales menores que a y d y ellos son mayores")
 }else if( b == d && b < a && a == c){
  console.log("b y d son iguales menores que a y c y ellos son mayores")
 }else if(c == a && c < d && b == d){
   console.log("c y a son iguales menores que b y d y ellos osn mayores") 
 }else if(c == b && c < a && a == d){
   console.log("c y b son iguales menores que a y d y ellos osn mayores") 
 }else if(c == d && c < a && a == b){
   console.log("c y d son iguales menores que a y b y ellos osn mayores") 
 } else if(d == a && d < b && b == c){
    console.log("d y a son iguales menores que b y c y ellos son mayores")
 }else if(d == b && d < a && a == c){
    console.log("d y b son iguales menores que a y c y ellos son mayores")
 }else if(d == c && d < a && a == b){
    console.log("d y c son iguales menores que a y b y ellos son mayores")
 }

  else if( a == b && a > c && c == d){
  console.log("a y b son iguales meyores que c y d y ellos son manores")
 }else if( a == c && a > b && b == d){
  console.log("a y c son iguales meyores que b y d y ellos son manores")
 }else if( a == d && a > b && b == c){
  console.log("a y d son iguales meyores que b y c y ellos son manores")
 }else if( b == a && b > c && c == d){
  console.log("b y a son iguales meyores que c y d y ellos son manores")
 }else if( b == c && b > a && a == d){
  console.log("b y c son iguales meyores que a y d y ellos son manores")
 }else if( b == d && b > a && a == c){
  console.log("b y d son iguales meyores que a y c y ellos son manores")
 }else if(c == a && c > d && b == d){
   console.log("c y a son iguales meyores que b y d y ellos son manores") 
 }else if(c == b && c > a && a == d){
   console.log("c y b son iguales meyores que a y d y ellos son manores") 
 }else if(c == d && c > a && a == b){
   console.log("c y d son iguales meyores que a y b y ellos son manores") 
 } else if(d == a && d > b && b == c){
    console.log("d y a son iguales meyores que b y c y ellos son manores")
 }else if(d == b && d > a && a == c){
    console.log("d y b son iguales meyores que a y c y ellos son manores")
 }else if(d == c && d > a && a == b){
    console.log("d y c son iguales meyores que a y b y ellos son manores")
 } else {
    console.log("todos son iguales")
 }

    