public class program34 {
    static int binarySearch(int[] a, int target) {
        int l = 0, r = a.length - 1;
        while(l <= r) {
            int m = l + (r - l) / 2;
            if(a[m] == target) return m;
            if(a[m] < target) l = m + 1;
            else r = m - 1;
        }
        return -1;
    }
    
    public static void main(String[] args) {
        int[] a = {2, 3, 4, 10, 40};
        int target = 10;
        int result = binarySearch(a, target);
        System.out.println("Index: " + result);
    }
}
