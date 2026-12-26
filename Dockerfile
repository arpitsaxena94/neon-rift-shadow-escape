FROM nginx:1.27-alpine

# Serve the browser game as a static site.
COPY . /usr/share/nginx/html/

# Render routes public HTTP traffic to nginx on port 80.
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
