# Use Node.js as the base image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your frontend code
COPY . .

RUN npm run build

# Expose the Next.js port
EXPOSE 3000

# Start the frontend bound to 0.0.0.0 so external Wi-Fi devices can connect
CMD ["npx", "next", "start", "-H", "0.0.0.0", "-p", "3000"]