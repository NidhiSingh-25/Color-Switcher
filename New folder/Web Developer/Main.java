/*import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int n = sc.nextInt();

        if (isPrime(n)) {
            System.out.println(n + " is a Prime number.");
        } else {
            System.out.println(n + " is not a Prime number.");
        }
    }

    // Method to check if a number is prime
    public static boolean isPrime(int n) {
        // Numbers less than 2 are not prime
        if (n <= 1) {
            return false;
        }

        // Check divisors from 2 to sqrt(n)
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) {
                return false; // Not prime if divisible
            }
        }

        return true; // Prime if no divisors found
    }
}*/


/*import java.util.Scanner;
public class Main {
    public static void main(String[] args) 
    {
        Scanner sc=new Scanner(System.in);
       int rows=sc.nextInt();
        
        int a = 0, b = 1; 
        
    
        for (int i = 1; i <= rows; i++)
         {
            
            for (int j = 1; j <= i; j++) 
            {
                System.out.print(a + " ");
                int next = a + b; 
                a = b; 
                b = next; 
            }
            System.out.println(); 
        }
    }
}*/

// import java.util.*;
// class Solution
// {
//     int catchingUp(int a,int b){
//         if(b==0)
//         {
//             return a;
//         }
//         return catchingUp(b,a%b);
//     }
// }


// public class Main {
//     public static void main(String[] args){
//         Scanner sc=new Scanner(System.in);
//         int a=sc.nextInt();
//         int b= sc.nextInt();
//         Solution Obj = new Solution();
//         System.out.println(Obj.catchingUp(a,b));
//     }
// }


// class LL{
// 	Node head;
// 	class Node{
// 		String data;
// 		Node next;
// 		Node(String data)
// 		{
// 			this.data=data;
// 			this.next=null;
// 		}
// 	}
// 	public  void addFirst(String data)
// 	{
//        Node newNode=new Node(data);
// 	   if(head==null)
// 	   {
// 		head=newNode;
// 		return;
// 	   }
// 	   newNode.next=head;
// 	   head=newNode;
// 	}
// 	public void printList()
// 	{
// 		Node curr=head;
// 		while(curr!=null)
// 		{
// 			System.out.print(curr.data+" -->");
// 			curr=curr.next;
// 		}
// 		System.out.print("null");
// 	}


// 	public static void main(String args[]){
// 		LL list=new LL();
// 		list.addFirst("Singh");
// 		list.addFirst("Nidhi");
// 		list.printList();
// 	}