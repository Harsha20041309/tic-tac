# Simple Tic Tac Toe Game in Python

def display_board(board):
    """Displays the current state of the 3x3 board."""
    print(f"\n {board[0]} | {board[1]} | {board[2]} ")
    print("-----------")
    print(f" {board[3]} | {board[4]} | {board[5]} ")
    print("-----------")
    print(f" {board[6]} | {board[7]} | {board[8]} \n")

def check_winner(board):
    """Checks if there is a winner or a draw."""
    # Winning combinations (rows, columns, diagonals)
    win_combinations = [
        (0, 1, 2), (3, 4, 5), (6, 7, 8), # Rows
        (0, 3, 6), (1, 4, 7), (2, 5, 8), # Columns
        (0, 4, 8), (2, 4, 6)             # Diagonals
    ]
    
    for a, b, c in win_combinations:
        if board[a] == board[b] == board[c] and board[a] != " ":
            return board[a] # Returns 'X' or 'O'
            
    if " " not in board:
        return "Draw"
        
    return None

def get_move(player, board):
    """Gets and validates the player's move."""
    while True:
        try:
            move = int(input(f"Player {player}, enter your move (1-9): ")) - 1
            if 0 <= move <= 8:
                if board[move] == " ":
                    return move
                else:
                    print("That position is already taken!")
            else:
                print("Please enter a number between 1 and 9.")
        except ValueError:
            print("Invalid input. Please enter a number.")

def play_game():
    """Main game loop for a single match."""
    board = [" "] * 9
    current_player = "X"
    
    print("Welcome to Tic Tac Toe!")
    print("Positions are numbered 1-9 starting from top-left.")
    
    while True:
        display_board(board)
        move = get_move(current_player, board)
        board[move] = current_player
        
        result = check_winner(board)
        if result:
            display_board(board)
            if result == "Draw":
                print("It's a draw!")
            else:
                print(f"Player {result} wins!")
            break
            
        # Switch players
        current_player = "O" if current_player == "X" else "X"

if __name__ == "__main__":
    while True:
        play_game()
        replay = input("Do you want to play again? (y/n): ").lower()
        if replay != 'y':
            print("Thanks for playing!")
            break
