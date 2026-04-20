import { Button } from 'antd'
import type { IProduct } from '../../interface/product'
import { useContext } from 'react'

type Props = {
    product:IProduct
}
const ProductItem = ({product}: Props) => {
  return (
    <div>
              <img src={product.image}/>
              <h3>{product.name}</h3>
              <Button type="primary">Thêm giở hàng</Button>
   </div>
  )
}

export default ProductItem