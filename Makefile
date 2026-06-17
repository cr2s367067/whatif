COMPOSE ?= docker compose
NODE_ENV ?= development

.DEFAULT_GOAL := up

.PHONY: up build down reload

up:
	NODE_ENV=$(NODE_ENV) $(COMPOSE) up

build:
	NODE_ENV=$(NODE_ENV) $(COMPOSE) build

down:
	NODE_ENV=$(NODE_ENV) $(COMPOSE) down

reload:
	$(MAKE) down NODE_ENV=$(NODE_ENV)
	$(MAKE) build NODE_ENV=$(NODE_ENV)
	$(MAKE) up NODE_ENV=$(NODE_ENV)
