import java.util.Scanner;

public class Taghvim {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Sal ra vared konid: ");
        int year = input.nextInt();

        System.out.print("Shomare mah (1 ta 12): ");
        int month = input.nextInt();

        System.out.print("Rooz aval mah chandshanbe ast? (0=Yekshanbe, 1=Doshanbe ... 6=Shanbe): ");
        int firstDay = input.nextInt();

        String monthName = "";
        int days = 0;

        switch (month) {
            case 1:
                monthName = "January";
                days = 31;
                break;
            case 2:
                monthName = "February";
                if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
                    days = 29;
                } else {
                    days = 28;
                }
                break;
            case 3:
                monthName = "March";
                days = 31;
                break;
            case 4:
                monthName = "April";
                days = 30;
                break;
            case 5:
                monthName = "May";
                days = 31;
                break;
            case 6:
                monthName = "June";
                days = 30;
                break;
            case 7:
                monthName = "July";
                days = 31;
                break;
            case 8:
                monthName = "August";
                days = 31;
                break;
            case 9:
                monthName = "September";
                days = 30;
                break;
            case 10:
                monthName = "October";
                days = 31;
                break;
            case 11:
                monthName = "November";
                days = 30;
                break;
            case 12:
                monthName = "December";
                days = 31;
                break;
            default:
                System.out.println("Mah eshtebah ast!");
                return;
        }

        System.out.println("\n" + monthName + " " + year);
        System.out.println("Su Mo Tu We Th Fr Sa");

        // fasele baraye rooz haye ghabl az shoroo mah
        switch (firstDay) {
            case 1: System.out.print("   "); break;
            case 2: System.out.print("      "); break;
            case 3: System.out.print("         "); break;
            case 4: System.out.print("            "); break;
            case 5: System.out.print("               "); break;
            case 6: System.out.print("                  "); break;
        }

        for (int i = 1; i <= days; i++) {
            if (i < 10) {
                System.out.print(" " + i + " ");
            } else {
                System.out.print(i + " ");
            }

            if ((i + firstDay) % 7 == 0) {
                System.out.println();
            }
        }
    }
}