from rembg import remove
from PIL import Image
input_path = 'C:\\Users\\mihog\\Downloads\\ChatGPT Image Mar 16, 2026, 04_27_03 PM.png'
output_path = 'c:\\Users\\mihog\\Downloads\\web port\\public\\hero-boy-transparent.png'
input_image = Image.open(input_path)
output_image = remove(input_image)
output_image.save(output_path)
