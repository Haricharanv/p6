Program 6 - Automated Build Pipeline (Docker Hub and GHCR)

1. Clone and open folder
   git clone https://github.com/haricharanv/p6.git
   cd p6

2. Run test (optional, requires Node.js)
   npm install
   npm test

3. Build Docker image
   docker build -t p6 .

4. Run container locally
   docker run -d -p 3000:3000 --name p6 p6

5. Test endpoints
   curl http://localhost:3000
   curl http://localhost:3000/health

6. Push image to Docker Hub
   docker login -u hari2code
   docker tag p6 hari2code/p6:latest
   docker push hari2code/p6:latest

7. Push image to GitHub Container Registry (GHCR - lowercase username)
   docker login ghcr.io -u Haricharanv
   docker tag p6 ghcr.io/haricharanv/p6:latest
   docker push ghcr.io/haricharanv/p6:latest

8. GitHub Actions CI/CD
   Pushing to main automatically triggers .github/workflows/docker-publish.yml
   Check status under the Actions tab on GitHub

9. Cleanup
   docker rm -f p6
   docker rmi p6
