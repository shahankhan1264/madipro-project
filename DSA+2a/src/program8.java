public class program8 {
    public static void main(String[] args) {
        int a[] = {1, 5, 3, 9, 2};
        int max = a[0], second = Integer.MIN_VALUE;
        for(int i = 1; i < a.length; i++) {
            if(a[i] > max) {
                second = max;
                max = a[i];
            } else if(a[i] > second && a[i] != max) {
                second = a[i];
            }
        }
        System.out.println("Second largest: " + second);
    }
}
