# API Documentation

A collection of API endpoints for user authentication, user management,
product categories, products, and shopping cart operations.

## Base URL

``` text
http://localhost:3000/api
```

## Authentication

Protected endpoints require a JWT access token in the request header.

For admin-only endpoints:

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
```

For other authenticated endpoints:

``` http
Authorization: Bearer <ACCESS_TOKEN>
```

> **Security note:** Never commit real passwords, JWT access tokens, or
> email verification tokens to a public repository. Replace placeholders
> with valid credentials only when testing locally.

------------------------------------------------------------------------

## 1. Authentication

### Register a User

**POST** `/auth/register`

Creates a new user account.

**Request body**

``` json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "johndoe@gmail.com",
  "password": "password"
}
```

### Verify Email

**POST** `/auth/verify-email`

Verifies a user's email address using the verification token.

**Request body**

``` json
{
  "token": "<EMAIL_VERIFICATION_TOKEN>"
}
```

### Login

**POST** `/auth/login`

Authenticates a user and returns an access token.

**Request body**

``` json
{
  "email": "johndoe@gmail.com",
  "password": "password"
}
```

## Forgot Password

**POST** `/auth/forgot-password`

Initiates the password recovery process for a user account. The user
provides their registered email address.

**Request headers**

``` http
Content-Type: application/json
```

**Request body**

``` json
{
  "email": "johndoe@gmail.com"
}
```

## Reset Password

**POST** `/auth/reset-password`

Resets the user's password using a valid password reset token. Both
password fields should contain the same new password.

**Request headers**

``` http
Content-Type: application/json
```

**Request body**

``` json
{
  "password1": "helloworld1",
  "password2": "helloworld1",
  "token": "<PASSWORD_RESET_TOKEN>"
}
```

------------------------------------------------------------------------

## 2. User Management

The following endpoints are restricted to users with the **admin** role.

### Get All Users

**GET** `/users`

Returns all registered users.

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
```

### Get User by ID

**GET** `/users/:id`

Returns a user by their ID.

**Example**

``` http
GET /users/6b20baa81d47e0af830961e9
```

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
```

------------------------------------------------------------------------

## 3. Category Management

### Create a Category

**POST** `/category/create`

Creates a new product category. Admin access is required.

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
Content-Type: application/json
```

**Request body**

``` json
{
  "name": "Electronics",
  "description": "About Electronics"
}
```

### Get All Categories

**GET** `/category`

Returns all available categories.

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
```

### Update a Category

**PUT** `/category/:id`

Updates a category by its ID. Admin access is required.

**Example**

``` http
POST /category/6b2b14d015347d41971cce54
```

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
Content-Type: application/json
```

**Request body**

``` json
{
  "name": "Sport",
  "description": "Sporting-activities"
}
```

------------------------------------------------------------------------

## 4. Product Management

### Create a Product

**POST** `/products/create`

Creates a new product. Admin access is required.

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
Content-Type: application/json
```

**Request body**

``` json
{
  "name": "PSG Jersey",
  "description": "Unisex wear for outdoors",
  "price": 400,
  "stock": 4,
  "category": "6b2b14d015347d41971cce54"
}
```

### Get All Products

**GET** `/products`

Returns all products.

### Get Product by ID

**GET** `/products/:id`

Returns a product by its ID.

**Example**

``` http
GET /products/6b2d91e5854c234a810eb1a6
```

### Update a Product

**PUT** `/products/:id`

Updates a product by its ID. Admin access is required.

**Example**

``` http
POST /products/6b2d91e5854c234a810eb1a6
```

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
Content-Type: application/json
```

**Request body**

``` json
{
  "stock": 4
}
```

### Delete a Product

**DELETE** `/products/:id`

Deletes a product by its ID. Admin access is required.

**Example**

``` http
DELETE /products/6b2c8d8f8b1337c8f9d089d6
```

**Headers**

``` http
Authorization: Bearer <ADMIN_ACCESS_TOKEN>
```

------------------------------------------------------------------------

## 5. Shopping Cart

The cart endpoints below require an authenticated user.

### Show Cart

**GET** `/cart`

Returns the authenticated user's shopping cart.

**Headers**

``` http
Authorization: Bearer <ACCESS_TOKEN>
```

### Add Item to Cart

**POST** `/cart/add-item`

Adds a product to the authenticated user's cart.

**Headers**

``` http
Authorization: Bearer <ACCESS_TOKEN>
Content-Type: application/json
```

**Request body**

``` json
{
  "productId": "6b2d91e5854c234a810eb1a6",
  "quantity": 1
}
```

### Remove Item from Cart

**DELETE** `/cart/remove-item/:productId`

Removes a product from the authenticated user's cart.

**Example**

``` http
GET /cart/remove-item/6b2d91e5854c234a810eb1a6
```

**Headers**

``` http
Authorization: Bearer <ACCESS_TOKEN>
```

### Update Cart Item Quantity

**PUT** `/cart/update-quantity/:productId`

Updates the quantity of a product in the authenticated user's cart.

**Example**

``` http
POST /cart/update-quantity/6b2d91e5854c234a810eb1a6
```

**Headers**

``` http
Authorization: Bearer <ACCESS_TOKEN>
Content-Type: application/json
```

**Request body**

``` json
{
  "quantity": 3
}
```

# API Endpoints

  -----------------------------------------------------------------------------
  Endpoint                                  Description
  ----------------------------------------- -----------------------------------
  `POST /auth/register`                     Register a new user account.

  `POST /auth/verify-email`                 Verify a user's email address.

  `POST /auth/login`                        Authenticate a user and obtain an
                                            access token.

  `POST /auth/forget-password`              Initiates the password recovery
                                            process by sending a reset request
                                            to the user's registered email
                                            address.                            

  `POST /auth/reset-password`               Resets the user's password using a
                                            valid password reset token and
                                            matching new password fields.

  `GET /users`                              Retrieve all registered users.

  `GET /users/:id`                          Retrieve a user by ID.

  `POST /category/create`                   Create a new product category.

  `GET /category`                           Retrieve all product categories.

  `POST /category/:id`                      Update a category by ID.

  `POST /products/create`                   Create a new product.

  `GET /products`                           Retrieve all products.

  `GET /products/:id`                       Retrieve a product by ID.

  `POST /products/:id`                      Update a product by ID.

  `DELETE /products/:id`                    Delete a product by ID.

  `GET /cart`                               Retrieve the authenticated user's
                                            shopping cart.

  `POST /cart/add-item`                     Add a product to the shopping cart.

  `GET /cart/remove-item/:productId`        Remove a product from the shopping
                                            cart.

  `POST /cart/update-quantity/:productId`   Update the quantity of a product in
                                            the shopping cart.
  -----------------------------------------------------------------------------

## Notes

-   Replace `:id` and `:productId` with the relevant resource IDs.
-   Replace `<ACCESS_TOKEN>` and `<ADMIN_ACCESS_TOKEN>` with valid JWTs
    returned by the login endpoint.
-   Email verification requires a valid token generated by the
    registration/verification process.
