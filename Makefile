# PinkBunnyStudios Website Orchestration Makefile

.PHONY: help dev prod build-dev build-prod down test logs clean

help:
	@echo "======================================================================"
	@echo "                   PinkBunnyStudios Website Makefile                  "
	@echo "======================================================================"
	@echo "Available commands:"
	@echo "  make dev         - Start local development server with hot-reload"
	@echo "  make prod        - Start production server (Nginx)"
	@echo "  make build-dev   - Rebuild the local development container"
	@echo "  make build-prod  - Rebuild the production Nginx container"
	@echo "  make down        - Stop and remove all running containers"
	@echo "  make test        - Run tests inside the local development container"
	@echo "  make logs        - Show logs from all running containers"
	@echo "  make clean       - Clean temporary directories and distribution folders"
	@echo "======================================================================"

dev:
	docker compose up web-dev

prod:
	docker compose up web-prod

build-dev:
	docker compose build web-dev

build-prod:
	docker compose build web-prod

down:
	docker compose down

test:
	docker compose run --rm web-dev npm run test -- --run

logs:
	docker compose logs -f

clean:
	rm -rf dist node_modules .vite
