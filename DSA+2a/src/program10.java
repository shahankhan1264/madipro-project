public class program10 {
    public static void main(String[] args) {
        int a[] = {1, 2, 4, 5, 6};
        int n = 6;
        int sum = n * (n + 1) / 2;
        for(int i : a) sum -= i;
        System.out.println("Missing number: " + sum);
    }
}
