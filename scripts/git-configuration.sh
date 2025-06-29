#! /bin/bash

# Set up git info
filename=".gitconfig"

while IFS="=" read -r key value; do
  key=$(echo "$key" | xargs)
  value="$(echo "$value" | xargs)"

  case "$key" in
    username) username="$value" ;;
    email) email="$value" ;;
  esac
done < "$filename"

git config --global user.username "$username"
git config --global user.email "$email"
