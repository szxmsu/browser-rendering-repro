# Steps to Reproduce

## 1. Install dependencies

Open your terminal and run:

``` shell
npm install
```

## 2. Start the preview server

Launch the preview server using the following command:

``` shell
npm run preview
```

The server should now be running at `http://localhost:8787`.

## 3. Trigger the bug

Execute this `curl` command in a new terminal window to hit the trigger endpoint:

``` shell
curl -i -X POST http://localhost:8787/render
```

# Expected Behavior

The server should return a **200 OK** response.

# Observed Behavior

The server returns a **500 Internal Server Error**.


