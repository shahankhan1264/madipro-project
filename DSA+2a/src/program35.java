public class program35 {
    static int findFirst(int[] a, int target) {
        int l = 0, r = a.length - 1, result = -1;
        while(l <= r) {
            int m = l + (r - l) / 2;
            if(a[m] == target) {
                result = m;
                r = m - 1;
            } else if(a[m] < target) l = m + 1;
            else r = m - 1;
        }
        return result;
    }
    
    static int findLast(int[] a, int target) {
        int l = 0, r = a.length - 1, result = -1;
        while(l <= r) {
            int m = l + (r - l) / 2;
            if(a[m] == target) {
                result = m;
                l = m + 1;
            } else if(a[m] < target) l = m + 1;
            else r = m - 1;
        }
        return result;
    }
    
    public static void main(String[] args) {
        int[] a = {1, 2, 2, 2, 3, 4, 5};
        int target = 2;
        System.out.println("First: " + findFirst(a, target) + ", Last: " + findLast(a, target));
    }
}
