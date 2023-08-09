import requests
import json

# API endpoint URL
url = "https://api.apiit.edu.my/transix-v2/schedule/active"

# Send GET request to the API
response = requests.get(url)

# Check if the request was successful (status code 200)
if response.status_code == 200:
    # Parse the response JSON data
    data = response.json()

    # Specify the file path to store the JSON data
    file_path = "apiData.json"

    # Write the data to the JSON file
    with open(file_path, "w") as file:
        json.dump(data, file, indent=4)

    print(f"Data has been successfully saved to {file_path}.")
else:
    print(f"Request failed with status code {response.status_code}.")
