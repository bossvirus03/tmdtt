import React from "react";
import TrashIcon from "../assets/Icon/TrashIcon";
import MinusIcon from "../assets/Icon/MinusIcon";
import PlusIcon from "../assets/Icon/PlusIcon";
import Button from "./Button";
import NextIcon from "../assets/Icon/NextIcon";
import { useGetCartByUserId } from "../hooks/useGetCartByUserId";

function Cart() {
  const userId = localStorage.getItem("userId");
  const { data: cartData, isPending, isError, error, refetch } = useGetCartByUserId(userId);

  const cartItems = cartData?.data?.data?.cartItems || [];
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div>
      <div className="container">
        <h1 className="font-extrabold text-[40px] mb-[55px] leading-[58px] font-[Integral]">
          YOUR CART
        </h1>
        <div className="flex gap-4">
          {/* left side */}
          <div className="w-[715px] px-6 py-5 border-2 rounded-2xl flex flex-col gap-5">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 py-10">Chưa có sản phẩm nào trong giỏ hàng.</div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center pb-4 border-b">
                  <div className="h-[124px] flex gap-4">
                    <img
                      className="w-[124px] h-[124px] object-cover"
                      src={item.product.mainImage}
                      alt={item.product.name}
                    />
                    <div>
                      <h1 className="text-[20px] font-bold">{item.product.name}</h1>
                      <span>
                        Size: <label className="opacity-65">{item.product.productVariants?.[0]?.size || "-"}</label>
                      </span>
                      <br />
                      <span>
                        Số lượng: <label className="opacity-65">{item.quantity}</label>
                      </span>
                      <p className="text-[24px] font-bold">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end justify-between flex-col">
                    <button className="mb-2 p-2 rounded-full hover:bg-red-100 transition" title="Xóa sản phẩm">
                      <TrashIcon />
                    </button>
                    <div className="bg-[#F0F0F0] flex items-center px-4 rounded-2xl h-[44px]">
                      <MinusIcon />
                      <span className="mx-5">{item.quantity}</span>
                      <PlusIcon />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* right side */}
          <div className="w-[505px] h-[325px] px-6 py-5 rounded-2xl border-2">
            <h1 className="text-[24px] font-bold leading-8">Order Summary</h1>
            <div className="mt-6 flex flex-col gap-4"> 
              <div>
                <span>Subtotal</span>
                <span className="float-right font-bold text-[20px]">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice)}
                </span>
              </div>
              <div>
                <span>Delivery Fee</span>
                <span className="float-right font-bold text-[20px]">15.000₫</span>
              </div>

              <div className="border-b-2"></div>

              <div>
                <span>Total</span>
                <span className="float-right font-bold text-[24px]">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice + 15000)}
                </span>
              </div>

              <Button isPrimary={true} className={'w-full'}>
                <div className="flex items-center justify-center gap-4">
                  <span>Go to Checkout</span>
                  <NextIcon color={'#FFF'}/>
                </div>
              </Button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
