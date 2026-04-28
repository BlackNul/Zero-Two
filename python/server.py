import time

def main():
    print("Python server started...")
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("Server stopping...")

if __name__ == "__main__":
    main()
