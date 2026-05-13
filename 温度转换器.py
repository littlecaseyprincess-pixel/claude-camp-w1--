print("温度转换器")
print("1. 摄氏度转华氏度")
print("2. 华氏度转摄氏度")
choice = input("请选择转换类型 (1 或 2): ")

if choice == '1':
    celsius = float(input("请输入摄氏度: "))
    fahrenheit = (celsius * 9/5) + 32
    print(f"{celsius}°C = {fahrenheit}°F")
elif choice == '2':
    fahrenheit = float(input("请输入华氏度: "))
    celsius = (fahrenheit - 32) * 5/9
    print(f"{fahrenheit}°F = {celsius}°C")
else:
    print("输入错误，请输入 1 或 2")