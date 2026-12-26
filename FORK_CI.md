# Fork workflow commands

Run these from a checkout with GitHub CLI authenticated to `drondeseries/altmount`.

## Test

```sh
gh workflow run fork-test.yml -R drondeseries/altmount -f ref=main -f packages='./...' -f run='' -f race=true -f postgres=false -f web=true -f sdk=false
```

## Build without publishing

```sh
gh workflow run fork-build.yml -R drondeseries/altmount -f ref=main -f tag=manual-check -f version=fork -f push=false
```

## CI dispatch

```sh
gh workflow run ci.yml -R drondeseries/altmount --ref main
```

## Watch and inspect a run

```sh
run_id=$(gh run list -R drondeseries/altmount --workflow fork-test.yml --limit 1 --json databaseId --jq '.[0].databaseId')
gh run watch "$run_id" -R drondeseries/altmount --exit-status
gh run view "$run_id" -R drondeseries/altmount --log-failed
```
