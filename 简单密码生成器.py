import random
import string

length = int(input("请输入密码长度："))

characters = string.ascii_letters + string.digits + string.punctuation
password = ""

for i in range(length):
    password += random.choice(characters)

print(f"生成的密码是：{password}")
