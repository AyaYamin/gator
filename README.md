## Gator - Blog Aggregator CLI

Gator is a command-line RSS feed aggregator built with TypeScript and PostgreSQL.

It allows  users to:
- Register and Login
- Add RSS feeds
- View available feeds
- Follow and unfollow feeds
- Aggregate blog posts from RSS feeds

-----------------------------------------------------------------------------------

## Requirements before running Gator:

Install :
- Node.js (v18 or later)
- npm
- PostgreSQL

## Technologies used :
- TypeScript
- Node.js
- PostgreSQL
- Drizzle ORM

-----------------------------------------------------------------------------------


## Database Setup : 

- Create a PostgreSQL database named `gator`

```sql
CREATE DATABASE gator;
```

- Run the database migrations:

```bash
npm run generate
npm run migrate
```


-----------------------------------------------------------------------------------


## Configuration

- Create a file named: ```~/.gatorconfig.json```
- Replace `username` and `password` with your PostgreSQL credentials.

```json
{
  "db_url": "postgres://username:password@localhost:5432/gator?sslmode=disable",
  "current_user_name": ""
}
```

-----------------------------------------------------------------------------------

## Running the CLI

Run commands using:
```bash npm run start <command>```

- Register a user: ```bash npm run start register aya```
- Login: ```bash npm run start login aya```
- List users: ```bash npm run start users```
- Add a feed: ```bash npm run start addfeed "Boot.dev" https://blog.boot.dev/index xml```
- List feeds: ```bash npm run start feeds```
- Follow a feed: ```bash npm run start follow https://blog.boot.dev/index.xml```
- List followed feeds:```bash npm run start following```
- Unfollow a feed:```bash npm run start unfollow https://blog.boot.dev/index.xml```
- Reset the database:```bash npm run start reset```

-----------------------------------------------------------------------------------

## Author

Aya Yamin
