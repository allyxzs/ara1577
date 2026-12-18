.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1577 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1577 demo
grafico:
	./bin/ara1577 grafico > assets/grafico.svg
serve:
	./bin/ara1577 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1577 grafico > /tmp/ara1577-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1577-grafico-check.svg
	./bin/ara1577 demo > /dev/null
	./bin/ara1577 plan exemplo/appointment.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
