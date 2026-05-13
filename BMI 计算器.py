height = float(input("请输入身高（米）："))
weight = float(input("请输入体重（公斤）："))

bmi = weight / (height ** 2)

print(f"你的 BMI 是：{bmi:.2f}")

if bmi < 18.5:
    print("建议：体重偏轻，可以适当增加营养。")
elif bmi < 24:
    print("建议：体重正常，请继续保持。")
elif bmi < 28:
    print("建议：体重偏重，可以适当增加运动。")
else:
    print("建议：体重较高，建议注意饮食并咨询专业人士。")
