import React, { useEffect, useState, useCallback } from 'react'

const SubTotal = ({items}) => {
  // console.log("items",items)
  const [price,setPrice] = useState(0)

  const totalAmount = useCallback(() => {
    let price = 0;
    items.map((item) => {
      price += item.price.cost;
      return null;
    });
    // return price;
    setPrice(price)
  }, [items])

  useEffect(()=>{
    totalAmount()
  },[totalAmount])
  return (
    <div className='sub_item'>
        {/* <h3>SubTotal (1 items): <strong style={{fontWeight:700,color:"#111"}}>$4049.00</strong></h3> */}
        <h3>SubTotal ({items.length} items): <strong style={{fontWeight:700,color:"#111"}}>${price}.00</strong></h3>
    </div>
  )
}

export default SubTotal