meal_price=float(input("请输入餐费金额: "))
tip_percent=float(input("请输入小费百分比: 例如 15 表示15%: "))
tip = meal_price * tip_percent / 100
total = meal_price + tip
print(f"餐费：{meal_price:.2f} 元")
print(f"小费：{tip:.2f} 元")
print(f"总金额：{total:.2f} 元")
